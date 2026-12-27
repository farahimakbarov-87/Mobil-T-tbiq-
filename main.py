import json
import os
from pathlib import Path

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

BASE = Path(__file__).resolve().parent
load_dotenv(BASE / ".env")

app = FastAPI(title="Şirkət saytı")


@app.get("/api/sirket")
def sirket():
    # Fayl hər sorğuda oxunur: sirket.json dəyişəndə serveri yenidən açmaq lazım deyil.
    melumat = json.loads((BASE / "sirket.json").read_text(encoding="utf-8"))
    # "daxili" bölməsi brauzerə göndərilmir.
    melumat.pop("daxili", None)
    return melumat


@app.get("/api/ayarlar")
def ayarlar():
    return {"chat_url": os.getenv("CHAT_URL", "")}


# Hazır React səhifəsi. API ünvanlarından sonra qoşulmalıdır.
app.mount("/", StaticFiles(directory=BASE / "frontend" / "dist", html=True), name="frontend")


if __name__ == "__main__":
    # Render PORT verir: onda sayt 0.0.0.0-da açılır. Öz kompüterinizdə yalnız localhost:3000.
    port = os.getenv("PORT")
    uvicorn.run(app, host="0.0.0.0" if port else "127.0.0.1", port=int(port or 3000))
