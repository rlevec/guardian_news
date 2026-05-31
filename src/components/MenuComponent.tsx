import styles from "../styles/menu.module.css"

import { routes } from "../routes";

import { Link, useLocation } from "react-router-dom";

import useSections from "../hooks/useSections";

import { useSearchStore } from "../store/useSearchStore";

import { useSidebarStore } from "../store/useSidebarStore";

import {
  House,
  Theater,
  Info,
  Beef,
  Paintbrush,
  Map,
  TrendingUp,
  Book,
  Briefcase,
  Handshake,
  MapPin,
  BookOpen,
  Building2,
  MessageCircle,
  Users,
  Puzzle,
  Sparkles,
  GraduationCap,
  Building,
  Trees,
  Package,
  Shirt,
  Clapperboard,
  UtensilsCrossed,
  Trophy,
  Gamepad2,
  Globe,
  Laptop,
  Shield,
  Activity,
  HelpCircle,
  School,
  Home,
  Scale,
  Sofa,
  Tv,
  Radio,
  CreditCard,
  CircleDollarSign,
  Music,
  Newspaper,
  Flag,
  Microscope,
  Search,
  Store,
  Heart,
  Smartphone,
  SlidersHorizontal,
  Eye,
  Plane,
  Ticket,
  Cloud,
  Crown,
} from "lucide-react";

const sectionIconMap: Record<string, any> = {
  favorites: Heart,
  home: House,
  about: Info,
  "animals-farmed": Beef,
  artanddesign: Paintbrush,
  "australia-news": Map,
  "better-business": TrendingUp,
  books: Book,
  business: Briefcase,
  "business-to-business": Handshake,
  cardiff: MapPin,
  "childrens-books-site": BookOpen,
  cities: Building2,
  commentisfree: MessageCircle,
  community: Users,
  crosswords: Puzzle,
  culture: Sparkles,
  "culture-network": Users,
  "culture-professionals-network": Users,
  edinburgh: MapPin,
  education: GraduationCap,
  "enterprise-network": Building,
  environment: Trees,
  extra: Package,
  fashion: Shirt,
  film: Clapperboard,
  food: UtensilsCrossed,
  football: Trophy,
  games: Gamepad2,
  "global-development": Globe,
  "global-development-professionals-network": Globe,
  "government-computing-network": Laptop,
  "guardian-foundation": Shield,
  "guardian-professional": Briefcase,
  "healthcare-network": Activity,
  help: HelpCircle,
  "higher-education-network": School,
  "housing-network": Home,
  inequality: Scale,
  info: Info,
  jobsadvice: Briefcase,
  katine: MapPin,
  law: Scale,
  leeds: MapPin,
  lifeandstyle: Sofa,
  local: Home,
  "local-government-network": Building,
  media: Tv,
  "media-network": Radio,
  membership: CreditCard,
  money: CircleDollarSign,
  music: Music,
  news: Newspaper,
  politics: Flag,
  "public-leaders-network": Users,
  science: Microscope,
  search: Search,
  "small-business-network": Store,
  "social-care-network": Heart,
  "social-enterprise-network": Handshake,
  society: Users,
  "society-professionals": Users,
  sport: Trophy,
  stage: Theater,
  "teacher-network": GraduationCap,
  technology: Smartphone,
  thefilter: SlidersHorizontal,
  "thefilter-us": SlidersHorizontal,
  theguardian: Newspaper,
  theobserver: Eye,
  travel: Plane,
  "travel/offers": Ticket,
  "tv-and-radio": Tv,
  "uk-news": MapPin,
  "us-news": MapPin,
  "us-wellness": Heart,
  "voluntary-sector-network": Heart, 
  weather: Cloud,
  wellness: Heart,
  "women-in-leadership": Crown,
  "working-in-development": Briefcase,
  world: Globe,
};

export default function Menu() {

  const { resetSearch } = useSearchStore()

  const { active, toggle } = useSidebarStore() 

  const { pathname } = useLocation()

  const { data, isLoading, isError } = useSections()

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error...</div>;
  }


  const homeSection = {
    id: "home",
    webTitle: "Home",

    apiUrl: "",
    editions: [
      {
        apiUrl: "",
        code: "",
        id: "",
        webTitle: "",
        webUrl: ""
      }
    ],


    webUrl: "",
  }

  const favoritesSection = {
    id: "favorites",
    webTitle: "Favorites",

    apiUrl: "",
    editions: [
      {
        apiUrl: "",
        code: "",
        id: "",
        webTitle: "",
        webUrl: ""
      }
    ],


    webUrl: "",
  }


  const isMenuActive = ({ sectionId }: { sectionId: string }): boolean => {
    const targetPathname = pathname.split("/").pop()
    const isHome = sectionId === "home" && pathname === "/"

    return isHome || targetPathname === sectionId
  }


  const handleLinkRedirect = () => {
    resetSearch()
    active && toggle()
  }


  return (
  <div className={styles.menu}>
    <div className={styles.fixed}>
      {[homeSection, favoritesSection].map((section) => {
        const Icon = sectionIconMap[section.id] || Newspaper;

        const linkMap: Record<string, string> = {
          home: routes.client.root,
          favorites: routes.client.favorites,
        };

        const linkPath =
          linkMap[section.id] ??
          `${routes.client.section}/${section.id}`;

        const menuActive = isMenuActive({ sectionId: section.id });

        return (
          <Link
            key={section.id}
            to={linkPath}
            onClick={() => handleLinkRedirect()}
            className={`${styles.section} ${
              menuActive ? styles.active : ""
            }`}
          >
            <div className={styles.icon}>
              <Icon />
            </div>
            <div className={styles.title}>{section.webTitle}</div>
          </Link>
        );
      })}
    </div>
    <div className={styles.scroll}>
      {data?.map((section) => {
        const Icon = sectionIconMap[section.id] || Newspaper;

        const menuActive = isMenuActive({ sectionId: section.id });

        return (
          <Link
            key={section.id}
            to={`${routes.client.section}/${section.id}`}
            onClick={() => handleLinkRedirect()}
            className={`${styles.section} ${
              menuActive ? styles.active : ""
            }`}
          >
            <div className={styles.icon}>
              <Icon />
            </div>
            <div className={styles.title}>
              {section.webTitle}
            </div>
          </Link>
        );
      })}
    </div>
  </div>
);
}