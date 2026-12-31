import { ArrowDownRight } from "lucide-react";

type Props = {
  onOpenHow: () => void;
};

export const Navbar = ({ onOpenHow }: Props) => {
  return (
    <nav className="topbar" aria-label="Navegación principal">
      <a className="mark" href="/" aria-label="FollowView, inicio">
        <span className="mark-symbol">
          <img src="/favicon.svg" alt="" width="31" height="31" />
        </span>
        <span className="mark-word">
          Follow<span>View</span>
        </span>
      </a>
      <div className="topbar-right">
        <button
          className="nav-link"
          type="button"
          aria-haspopup="dialog"
          onClick={onOpenHow}
        >
          Cómo funciona <ArrowDownRight size={15} />
        </button>
      </div>
    </nav>
  );
};
