"use client"

import React from "react"
import { Navbar } from "../components/layout/Navbar"
import { Button } from "../components/primitives/Button"
import { Card } from "../components/patterns/Card"
import { Alert } from "../components/feedback/Alerts"
import { Toast } from "../components/feedback/Toast"

export default function Home() {
  const [showToast, setShowToast] = React.useState(false)
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      <main className="max-w-4xl mx-auto p-8 space-y-6">
        <h1 className="text-3xl font-semibold">Demo — Sistema de diseño</h1>

        <section>
          <h2 className="text-xl mb-2">Botones</h2>
          <div className="flex gap-3">
            <Button variant="neutral">Neutral</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger" isLoading>
              Eliminando
            </Button>
          </div>
        </section>

        <section>
          <h2 className="text-xl mb-2">Alert</h2>
          <Alert dismissible variant="warning">
            Este es un mensaje de prueba (warning)
          </Alert>
        </section>

        <section>
          <h2 className="text-xl mb-2">Card</h2>
          <Card footer={<div>Pie de card</div>}>
            <p>Contenido de ejemplo dentro del Card.</p>
            <div className="mt-3">
              <Button variant="info" onClick={() => setShowToast(true)}>
                Mostrar Toast
              </Button>
            </div>
          </Card>
        </section>

        {showToast && (
          <Toast
            variant="info"
            message="Acción completada"
            onClose={() => setShowToast(false)}
          />
        )}
      </main>
    </div>
  )
}
