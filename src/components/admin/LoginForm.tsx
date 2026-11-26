"use client";

import { useActionState, useState } from "react";
import { Lock, LogIn } from "lucide-react";
import {
  loginAction,
  type LoginActionState,
} from "@/app/painel-admin/actions";
import { TurnstileWidget } from "@/components/security/TurnstileWidget";

interface LoginFormProps {
  nextPath: string;
  isConfigured: boolean;
}

const initialState: LoginActionState = {};

export function LoginForm({ nextPath, isConfigured }: LoginFormProps) {
  const turnstileEnabled = Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );
  const [turnstileToken, setTurnstileToken] = useState("");
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <input type="hidden" name="next" value={nextPath} />
      <input
        type="hidden"
        name="cf-turnstile-response"
        value={turnstileToken}
      />

      {!isConfigured ? (
        <div className="border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
          <p className="font-bold uppercase tracking-wider">
            Acesso temporariamente indisponível
          </p>
          <p className="mt-1">
            O serviço de autenticação não está habilitado neste ambiente.
            Contate o administrador do sistema.
          </p>
        </div>
      ) : null}

      {state.error ? (
        <div
          role="alert"
          className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {state.error}
        </div>
      ) : null}

      <div>
        <label
          htmlFor="admin-email"
          className="block text-xs font-bold uppercase tracking-wider text-fba-text"
        >
          E-mail administrativo
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="email@email.com"
          className="mt-2 w-full border border-fba-border bg-fba-bg/60 px-4 py-3 text-sm text-fba-text outline-none transition-colors focus:border-fba-bordo focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-xs font-bold uppercase tracking-wider text-fba-text"
        >
          Senha
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••••••"
          className="mt-2 w-full border border-fba-border bg-fba-bg/60 px-4 py-3 text-sm text-fba-text outline-none transition-colors focus:border-fba-bordo focus:bg-white"
        />
      </div>

      <TurnstileWidget
        action="login"
        onTokenChange={setTurnstileToken}
        resetSignal={state.attemptId ?? 0}
      />

      <button
        type="submit"
        disabled={
          isPending || !isConfigured || (turnstileEnabled && !turnstileToken)
        }
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-fba-bordo px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Lock className="h-4 w-4 animate-pulse" aria-hidden="true" />
            <span>Verificando credenciais...</span>
          </>
        ) : (
          <>
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>Entrar no Painel</span>
          </>
        )}
      </button>
    </form>
  );
}
