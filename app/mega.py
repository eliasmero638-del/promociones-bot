"""Carpetas públicas de MEGA: ver la lista y bajar UN archivo a la vez.

carpeta = abrir(url)            -> Carpeta (solo lee la lista, no descarga nada)
carpeta.buscar("kia rio 2004")  -> [Nodo]
carpeta.bajar(nodo, ruta)       -> descarga, descifra y comprueba el archivo
"""

import base64
import json
import os
import random
import re
import time
import unicodedata
from dataclasses import dataclass

import requests
from Crypto.Cipher import AES

API = "https://g.api.mega.co.nz/cs"
ENLACE_RE = re.compile(
    r"https?://(?:www\.)?mega(?:\.co)?\.nz/(?:folder/([\w-]+)#([\w-]+)(?:/folder/([\w-]+))?"
    r"|#F!([\w-]+)!([\w-]+))", re.I)
VACIAS = {"de", "del", "la", "el", "los", "las", "un", "una", "y", "para", "diagrama",
          "diagramas", "busca", "buscar", "buscame", "dame", "carro", "quiero"}


class MegaError(Exception):
    pass


@dataclass
class Nodo:
    id: str
    padre: str
    es_carpeta: bool
    nombre: str
    tam: int = 0
    clave: bytes = b""
    ruta: str = ""


def es_enlace(url: str) -> bool:
    return bool(ENLACE_RE.search(url))


def abrir(url: str) -> "Carpeta":
    m = ENLACE_RE.search(url)
    if not m:
        raise MegaError("No reconozco ese enlace de carpeta de MEGA.")
    try:
        clave = _b64(m.group(2) or m.group(5))
    except ValueError:
        clave = b""
    if len(clave) != 16:
        raise MegaError("Al enlace le falta la clave (lo que va después del #). Cópialo completo.")
    return Carpeta(m.group(1) or m.group(4), clave, m.group(3))


class Carpeta:
    def __init__(self, ident: str, clave: bytes, sub: str | None = None):
        self.ident = ident
        datos = _api({"a": "f", "c": 1, "r": 1, "ca": 1}, ident)
        self.nodos: dict[str, Nodo] = {}
        for f in datos.get("f", []):
            nodo = _leer_nodo(f, clave)
            if nodo:
                self.nodos[nodo.id] = nodo
        if not self.nodos:
            raise MegaError("La carpeta está vacía o no pude leerla.")
        self.hijos: dict[str, list[Nodo]] = {}
        for n in self.nodos.values():
            self.hijos.setdefault(n.padre, []).append(n)
        for lista in self.hijos.values():
            lista.sort(key=lambda n: (not n.es_carpeta, _plano(n.nombre)))
        raices = [n.id for n in self.nodos.values() if n.padre not in self.nodos]
        self.raiz = sub if sub in self.nodos else raices[0]
        pendientes, vistos = [(self.raiz, "")], set()
        while pendientes:
            padre, base = pendientes.pop()
            if padre in vistos:
                continue
            vistos.add(padre)
            for n in self.hijos.get(padre, []):
                n.ruta = f"{base}/{n.nombre}" if base else n.nombre
                if n.es_carpeta:
                    pendientes.append((n.id, n.ruta))

    def contenido(self, ident: str | None = None) -> list[Nodo]:
        return self.hijos.get(ident or self.raiz, [])

    def archivos(self) -> list[Nodo]:
        return [n for n in self.nodos.values() if not n.es_carpeta and n.ruta]

    def buscar(self, texto: str) -> tuple[list[Nodo], bool]:
        """Archivos cuya ruta tiene todas las palabras. El segundo valor es True
        si hubo que ignorar los números (el año) para encontrar algo."""
        palabras = [p for p in _plano(texto).split() if p not in VACIAS]
        if not palabras:
            return [], False
        anios = [int(p) for p in palabras if re.fullmatch(r"(19|20)\d\d", p)]
        otras = [p for p in palabras if not re.fullmatch(r"(19|20)\d\d", p)]
        base = [n for n in self.archivos() if _tiene(n.ruta, otras)] if otras else self.archivos()
        con_anio = [n for n in base if all(_cubre(n.ruta, a) for a in anios)]
        if con_anio or not otras:
            return _orden(con_anio), False
        return _orden(base), bool(anios and base)

    def bajar(self, nodo: Nodo, destino: str) -> str:
        r = _api({"a": "g", "g": 1, "ssl": 2, "n": nodo.id}, self.ident)
        if not r.get("g"):
            raise MegaError(_motivo(r.get("e", -1)))
        aes = bytes(a ^ b for a, b in zip(nodo.clave[:16], nodo.clave[16:]))
        iv = nodo.clave[16:24]
        ctr = AES.new(aes, AES.MODE_CTR, nonce=iv, initial_value=0)
        total, mac = 0, bytes(16)
        try:
            with requests.get(r["g"], stream=True, timeout=120) as resp, open(destino, "wb") as fh:
                if resp.status_code == 509:
                    raise MegaError(_motivo(-17))
                if resp.status_code != 200:
                    raise MegaError(f"MEGA respondió con error {resp.status_code}.")
                resp.raw.decode_content = True
                for tam in _trozos():
                    datos = _leer(resp.raw, tam)
                    if not datos:
                        break
                    claro = ctr.decrypt(datos)
                    fh.write(claro)
                    total += len(claro)
                    relleno = claro + bytes(-len(claro) % 16)
                    trozo = AES.new(aes, AES.MODE_CBC, iv=iv * 2).encrypt(relleno)[-16:]
                    mac = AES.new(aes, AES.MODE_ECB).encrypt(_xor(mac, trozo))
        except (requests.RequestException, OSError) as e:
            raise MegaError(f"Se cortó la descarga ({type(e).__name__}). Inténtalo otra vez.")
        except MegaError:
            raise
        except Exception as e:  # cortes de urllib3 al leer directo
            raise MegaError(f"Se cortó la descarga ({type(e).__name__}). Inténtalo otra vez.")
        if total != nodo.tam:
            raise MegaError("El archivo llegó incompleto. Inténtalo otra vez.")
        if _xor(mac[:4], mac[4:8]) + _xor(mac[8:12], mac[12:]) != nodo.clave[24:32]:
            raise MegaError("El archivo llegó dañado. Inténtalo otra vez.")
        return destino


# ====================================================================== interno
def _leer(raw, tam):
    partes, falta = [], tam
    while falta:
        b = raw.read(falta)
        if not b:
            break
        partes.append(b)
        falta -= len(b)
    return b"".join(partes)


def _trozos():
    for i in range(1, 9):
        yield i * 131072
    while True:
        yield 1048576


def _xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))


def _b64(t: str) -> bytes:
    return base64.urlsafe_b64decode(t + "=" * (-len(t) % 4))


def _plano(t: str) -> str:
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def _tiene(ruta, palabras):
    texto = _plano(ruta)
    sueltas = texto.split()
    # Las palabras cortas (rio, i10) deben empezar palabra: «rio» no es «exterior»
    return all(any(s.startswith(p) for s in sueltas) or (len(p) > 4 and p in texto)
               for p in palabras)


def _cubre(ruta, anio):
    if re.search(rf"(?<!\d){anio}(?!\d)", ruta):
        return True
    for a, b in re.findall(r"(?<!\d)((?:19|20)\d\d)\s*(?:-|–|_|a|al|to)\s*((?:19|20)?\d\d)(?!\d)",
                           ruta, re.I):
        fin = int(b) if len(b) == 4 else int(a[:2] + b)
        if int(a) <= anio <= fin:
            return True
    return False


def _orden(nodos):
    return sorted(nodos, key=lambda n: _plano(n.ruta))


def _leer_nodo(f, maestra):
    if f.get("t") not in (0, 1):
        return None
    for parte in (f.get("k") or "").split("/"):
        try:
            cifrada = _b64(parte.split(":")[-1])
            if len(cifrada) != (16 if f["t"] else 32):
                continue
            clave = AES.new(maestra, AES.MODE_ECB).decrypt(cifrada)
            aes = clave if f["t"] else _xor(clave[:16], clave[16:])
            crudo = AES.new(aes, AES.MODE_CBC, iv=bytes(16)).decrypt(_b64(f["a"]))
            if not crudo.startswith(b'MEGA{"'):
                continue
            nombre = json.loads(crudo[4:].rstrip(b"\0").decode("utf-8", "replace")).get("n")
        except (ValueError, KeyError):
            continue
        return Nodo(f["h"], f.get("p", ""), f["t"] == 1, str(nombre or "sin nombre"),
                    int(f.get("s") or 0), clave)
    return None


def _api(orden, carpeta):
    for intento in range(4):
        if intento:
            time.sleep(2 ** intento)
        try:
            r = requests.post(API, params={"id": random.randrange(10 ** 9), "n": carpeta},
                              json=[orden], timeout=180)
        except requests.RequestException as e:
            error = MegaError(f"No pude conectar con MEGA ({type(e).__name__}).")
            continue
        if r.status_code != 200:
            error = MegaError(f"MEGA no dejó entrar al bot (error {r.status_code}).")
            if r.status_code < 500:
                raise error
            continue
        try:
            datos = r.json()
        except ValueError:
            raise MegaError("MEGA respondió algo que no entiendo.")
        if isinstance(datos, list) and datos:
            datos = datos[0]
        if isinstance(datos, dict):
            return datos
        error = MegaError(_motivo(datos))
        if datos not in (-3, -4, -18):  # solo estos son «espera un poco»
            raise error
    raise error


def _motivo(codigo):
    return {-2: "El enlace de MEGA está mal copiado.",
            -9: "MEGA dice que esa carpeta o archivo ya no existe.",
            -11: "MEGA no da permiso para ver esa carpeta.",
            -14: "La clave del enlace no es correcta.",
            -16: "MEGA cerró la cuenta que compartía esa carpeta.",
            -17: "Se llegó al límite gratis de descargas de MEGA. Prueba más tarde.",
            -18: "MEGA no tiene disponible ese archivo ahora. Prueba más tarde.",
            }.get(codigo, f"MEGA respondió con el error {codigo}.")
