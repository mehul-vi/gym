import { Link } from "react-router-dom";
import { ArrowLeft, Dumbbell } from "lucide-react";
import { gymInfo, getWhatsAppUrl } from "../data/gymData";

const NotFound = () => {
  return (
    <main className="min-h-screen bg-[#08080A] text-zinc-100 flex items-center justify-center px-5">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-900 border border-white/10 mb-6">
          <Dumbbell className="h-10 w-10 text-orange-500" />
        </div>
        <h1 className="font-display text-6xl font-bold uppercase tracking-tight text-white mb-4">
          404
        </h1>
        <p className="text-lg text-zinc-400 mb-8">
          That page doesn't exist — probably wandered off to the cardio deck.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="bg-orange-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition-colors hover:bg-orange-400 inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 transition-colors hover:border-orange-500 hover:text-orange-500 inline-flex items-center gap-2"
          >
            <span>WhatsApp Desk</span>
          </a>
        </div>
        <p className="mt-10 text-xs text-zinc-500">
          {gymInfo.address}
        </p>
      </div>
    </main>
  );
};

export default NotFound;