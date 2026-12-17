import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Address } from "viem";
import { Notice } from "../components/Notice.tsx";
import { explorerUrl } from "../lib/config.ts";
import { useChain } from "../wallet/context.ts";

type CopyState = "idle" | "copied" | "failed";

function TokenAddress({ token }: { token: Address }) {
  const [state, setState] = useState<CopyState>("idle");
  useEffect(() => {
    if (state !== "copied") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);
  const copy = () =>
    navigator.clipboard.writeText(token).then(
      () => setState("copied"),
      () => setState("failed"),
    );
  const code = <code className="break">{token}</code>;
  return (
    <>
      <h3>If USDC doesn't show in your wallet</h3>
      <p>Add it as a custom token with this address. Check it matches before you buy or receive.</p>
      <p>USDC on BNB Smart Chain: {explorerUrl ? <a href={`${explorerUrl}/token/${token}`}>{code}</a> : code}</p>
      <p>
        <button type="button" className="btn btn--ghost btn--small" onClick={copy}>
          {state === "copied" ? "Copied" : "Copy address"}
        </button>
      </p>
      <p role="status" className={state === "failed" ? "hint" : "visually-hidden"}>
        {state === "copied" && "Address copied."}
        {state === "failed" && "Couldn't copy. Press and hold the address to copy it."}
      </p>
    </>
  );
}

export function GettingStarted() {
  const chainState = useChain();
  const meta = chainState.status === "ready" ? chainState.meta : null;

  return (
    <section className="prose start" aria-labelledby="start-title">
      <p className="label">Getting started</p>
      <h1 id="start-title">New to wallets? Start here</h1>
      <p className="lead">
        A few steps to set up a wallet, so you can take jobs or post them, and know what you are confirming.
      </p>

      <h2>What you need</h2>
      <ul>
        <li>Everyone: a wallet and a little BNB for network fees.</li>
        <li>To post a job: also the reward in USDC on BNB Smart Chain (BEP-20).</li>
        <li>To take a job, you don't need USDC. The reward is paid to you in USDC.</li>
      </ul>

      <h2>Set up</h2>
      <ol className="howto">
        <li>
          <h3>Install a wallet</h3>
          <p>
            On a computer, add a wallet extension to your browser, such as MetaMask. On a phone, install a wallet app,
            such as Trust Wallet, and open sqrJOBS in the browser built into the app.
          </p>
          <p>
            The wallet shows you a recovery phrase: a list of words. Write it on paper and keep it safe. Anyone who has
            it can take everything in the wallet. Never share it. sqrJOBS will never ask for it.
          </p>
        </li>
        <li>
          <h3>Get a little BNB for fees</h3>
          <p>
            Every transaction costs a small network fee, paid in BNB. Buy a small amount in your wallet app or on an
            exchange. To receive it, copy your address from your wallet's Receive screen.
          </p>
          <Notice tone="warning" title="Pick the right network">
            <p>
              When you send or buy BNB or USDC, pick BNB Smart Chain as the network. Exchanges often list it as "BSC" or
              "BEP20". Funds sent on another network may not arrive.
            </p>
          </Notice>
        </li>
        <li>
          <h3>Get USDC (only to post)</h3>
          <p>If you only take jobs, skip this step.</p>
          <p>Get enough USDC on BNB Smart Chain for the reward you want to offer, and send it to your wallet.</p>
        </li>
        <li>
          <h3>Connect</h3>
          <p>
            Press <strong>Connect wallet</strong> at the top of the page and approve the request in your wallet. Your
            wallet then asks to add BNB Smart Chain or switch to it. Approve that too.
          </p>
          <p>
            If the button says <strong>No wallet found</strong>, this browser has no wallet. Install a wallet extension,
            or open sqrJOBS inside your wallet app's browser.
          </p>
        </li>
      </ol>

      {meta && <TokenAddress token={meta.token} />}

      <h2>Before you confirm</h2>
      <div className="qa">
        <div>
          <h3>Where is the reward held?</h3>
          <p>
            In an escrow contract. It has no owner, no admin and no fees. The reward goes to the worker when the poster
            accepts the work, or when the review period passes. It goes back to the poster if they cancel before anyone
            takes the job, or if no result arrives by the deadline.
          </p>
          <Notice tone="warning" title="Risk">
            <p>
              Rewards are held by a smart contract that has not been audited. Only lock amounts you can afford to lose.
              Nobody, including sqrDAO, can recover funds sent by mistake.
            </p>
            <p>
              USDC's issuer can pause the token or block addresses, which would stop payouts and refunds for those
              addresses.
            </p>
          </Notice>
        </div>
        <div>
          <h3>What am I approving?</h3>
          <p>
            Posting a job takes two confirmations. First an approval, which lets the escrow contract take exactly the
            reward from your wallet. Then the post itself, which locks the reward.
          </p>
          <p>
            Your wallet may call this a spending cap. It should equal the reward. If it shows a larger amount or
            "unlimited", reject it.
          </p>
          <p>
            Taking a job needs no approval. Claiming or applying is one confirmation, and submitting is another. No USDC
            leaves your wallet, only the BNB fee. If you take a job and deliver nothing, the poster can drop you after a
            grace period.
          </p>
        </div>
        <div>
          <h3>What does it cost?</h3>
          <p>
            sqrJOBS charges no fees. Each transaction costs a small network fee in BNB, and your wallet shows it before
            you confirm.
          </p>
        </div>
        <div>
          <h3>What will sqrJOBS never ask for?</h3>
          <p>
            Your recovery phrase or private keys. There is no account or sign-up, and nothing about your session is
            stored on a server.
          </p>
        </div>
      </div>

      <div className="start-close">
        <p>Ready? Find a job to take, or post your own.</p>
        <p className="start-close__actions">
          <Link className="btn btn--primary" to="/">
            Browse open jobs
          </Link>
          <Link className="btn btn--secondary" to="/post">
            Post a job
          </Link>
        </p>
      </div>
    </section>
  );
}
