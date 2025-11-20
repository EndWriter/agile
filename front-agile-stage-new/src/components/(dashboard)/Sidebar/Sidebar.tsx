"use client";

import { NavLink, NavLinkArray } from "@/interfaces/navlinkInterface";
import { redirect, usePathname } from "next/navigation";
import { useState } from "react";
import { MdLogout, MdMenu, MdOutlineMenuBook } from "react-icons/md";
import { ProduitIcon } from "../../../../public/icons/ProduitIcon";
import { ProgrammeIcon } from "../../../../public/icons/fiches/ProgrammeIcon";
import { ProfilIcon } from "../../../../public/icons/ProfilIcon";
import { UimmIcon } from "../../../../public/icons/UimmIcon";
import Link from "next/link";
import { ModulesIcon } from "../../../../public/icons/fiches/ModulesIcon";
import { CompetencesIcon } from "../../../../public/icons/fiches/CompetencesIcon";
import { BlocIcon } from "../../../../public/icons/fiches/BlocIcon";
import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";
import { Folder } from "../../../../public/icons/editor/Folder";
import { File } from "../../../../public/icons/editor/File";
import { SidebarUser } from "../../../../public/icons/SidebarUser";
import { Params } from "../../../../public/icons/Params";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../../public/fonts/selection.json";
import { signOut, useSession } from "next-auth/react";
import { User } from "next-auth";
import ProfileModal from "../Modal/ProfileModal";

/**
 * Fonction pour obtenir les initiales d'un utilisateur à partir de son prénom et de son nom
 * @param prenom
 * @param nom
 * @returns
 */
const getInitials = (prenom: string, nom: string): string => {
  return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
};
/**
 * Composant fonctionnel Sidebar
 * @returns
 */
const Sidebar = () => {
  const { data: session, update } = useSession();
  const user: User = session?.user as User;
  if (!user || !user.role) {
    redirect(`${process.env.NEXTAUTH_URL}/`);
  }

  const [sidebarActive, setSidebarActive] = useState(false);
  const [userModalActive, setUserModalActive] = useState(false);
  const pathname = usePathname();

  /**
   * Définir les liens de navigation en fonction du rôle de l'utilisateur
   */
  const linksInge: NavLinkArray[] = [
    {
      title: "Catalogue de formation",
      links: [
        {
          id: 1,
          href: "/dashboard/module",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="module"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6 "
            />
          ),
          text: "Modules",
          admin: false,
          disabled: user.role.CONTENT == null,
        },
        {
          id: 1,
          href: "/dashboard/competence",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="competence"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6"
            />
          ),
          text: "Compétences",
          admin: false,
          disabled: user.role.CONTENT == null,
        },
        {
          id: 1,
          href: "/dashboard/bloc",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="bloc"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6"
            />
          ),
          text: "Blocs",
          admin: false,
          disabled: user.role.CONTENT == null,
        },
        {
          id: 1,
          href: "/dashboard/certification",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="certification"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6"
            />
          ),
          text: "Certifications",
          admin: false,
          disabled: user.role.CONTENT == null,
        },
        {
          id: 1,
          href: "/dashboard/formation",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="formation"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6 "
            />
          ),
          text: "Formations",
          admin: false,
          disabled: user.role.CONTENT == null,
        },
        // {
        //   id: 1,
        //   href: "#",
        //   icon: <MdOutlineMenuBook className="text-uimm-gray-3 w-6 h-6" />,
        //   text: "Publications",
        //   admin: false,
        //   disabled: true,
        // },
      ],
      disabled: false,
    },
    {
      title: "Catalogue des produits",
      links: [
        {
          id: 1,
          href: "/dashboard/produit",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="produit"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6 "
            />
          ),
          text: "Produits",
          admin: false,
          disabled: user.role.PRODUCT == null,
        },
        {
          id: 1,
          href: "/dashboard/fiche-commerciale",
          icon: (
            <IcomoonReact
              icon="fiche-commerciale"
              iconSet={iconSet}
              className="text-uimm-white w-6 h-6"
              color="white"
            />
          ),
          text: "Fiches commerciales",
          admin: false,
          disabled: user.role.COMMERCIAL == null,
        },
        {
          id: 1,
          href: "/dashboard/publication",
          icon: (
            <IcomoonReact
              icon="livre"
              iconSet={iconSet}
              className="text-uimm-white w-6 h-6"
              color="white"
            />
          ),
          text: "Publication",
          admin: false,
          disabled: user.role.EXPORT == null,
        },
        // {
        //   id: 1,
        //   href: "#",
        //   icon: <MdOutlineMenuBook className="text-uimm-gray-3 w-6 h-6" />,
        //   text: "Publications",
        //   admin: false,
        //   disabled: true,
        // },
      ],
      disabled: false,
    },
    {
      title: "Offres Commerciales",
      links: [
        {
          id: 1,
          href: "/dashboard/programme",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="programme-client"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6 "
            />
          ),
          text: "Programmes spécifiques",
          admin: false,
          disabled: user.role.OFFER == null,
        },
        // {
        //   id: 1,
        //   href: "/dashboard/devis",
        //   icon: <File fillcolor="white" className="text-uimm-gray-3 w-6 h-6" />,
        //   text: "Devis",
        //   admin: false,
        //   disabled: user.role.DEVIS == null,
        // },
        {
          id: 1,
          href: "/dashboard/fiche-contractuelle",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="fiche-contractuelle"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6 "
            />
          ),
          text: "Fiches contractuelles",
          admin: false,
          disabled: user.role.ADMIN == null,
        },
      ],
      disabled: false,
    },
    {
      title: "Administration",
      links: [
        {
          id: 1,
          href: "/dashboard/users",
          icon: (
            <SidebarUser
              fillcolor="white"
              className="text-uimm-gray-3 w-6 h-6"
            />
          ),
          text: "Utilisateurs et droits",
          admin: true,
          disabled: user.role.ADMIN == null,
        },
        {
          id: 1,
          href: "/dashboard/configuration-commerciale",
          icon: (
            <IcomoonReact
              iconSet={iconSet}
              icon="config-commerciale"
              fill={"white"}
              className="text-uimm-gray-3 w-6 h-6 "
            />
          ),
          text: "Configuration commerciale",
          admin: true,
          disabled: user.role.ADMIN == null,
        },
        {
          id: 1,
          href: "/dashboard/configuration",
          icon: (
            <Params fillcolor="white" className="text-uimm-gray-3 w-6 h-6" />
          ),
          text: "Configuration AGILe",
          admin: true,
          disabled: user.role.ADMIN == null,
        },
      ],
      disabled: user.role.ADMIN == null,
    },
  ];

  const commonLinks: NavLink[] = [
    // {
    //   id: 4,
    //   href: "/dashboard/module",
    //   icon: (
    //     <Switch fillcolor="white" className="text-uimm-gray-3 w-6 h-6"/>
    //   ),
    //   text: user?.role !== "admin" ? `Écran Lecture` : "Écran Lecture",
    //   admin: false
    // },
    {
      id: 2,
      href: "/dashboard/news",
      icon: (
        <IcomoonReact
          iconSet={iconSet}
          icon="menu_book"
          fill={"white"}
          className="text-uimm-gray-3 w-6 h-6 "
        />
      ),
      text: "News",
      admin: true,
      disabled: user.role.ADMIN == null,
    },
    {
      id: 3,
      href: "/dashboard/aide",
      icon: (
        <IcomoonReact
          iconSet={iconSet}
          icon="help_outline"
          fill={"white"}
          className="text-uimm-gray-3 w-6 h-6 "
        />
      ),
      text: "Aide",
      admin: false,
      disabled: false,
    },
    {
      id: 4,
      href: "#",
      onClick: () => setUserModalActive(true),
      icon: (
        <div className="flex flex-row items-center justify-center rounded-full w-6 h-6 font-bold  text-[8px] xl:text-[10px] text-uimm-gray-3">
          <ProfilIcon
            initials={user ? getInitials(user.firstName, user.lastName) : "?"}
            white={true}
            rounded={false}
          />
        </div>
      ),
      text: user
        ? `${user.firstName} ${user.lastName.toUpperCase()}`
        : "Mon Profil",
      admin: false,
      disabled: true,
    },
    {
      id: 5,
      href: "/",
      onClick: () => signOut(),
      icon: <MdLogout className="text-uimm-gray-3 w-6 h-6" />,
      text: "Me déconnecter",
      admin: false,
      disabled: false,
    },
    {
      id: 6,
      href: "#",
      icon: <UimmIcon className="text-uimm-gray-3 w-6 h-6" />,
      text: "Pôle formation UIMM",
      admin: false,
      disabled: true,
    },
  ];

  const items = linksInge;

  const bottomLinks = commonLinks;
  return (
    <>
      {userModalActive ? (
        <ProfileModal
          user={user}
          isOpen={userModalActive}
          setIsOpen={setUserModalActive}
          updateSession={update}
        />
      ) : null}
      <button
        onClick={() => setSidebarActive(!sidebarActive)}
        className="text-uimm-gray-3 visible bg-uimm-blue-3 p-2 w-full !z-[900] xl:hidden fixed flex justify-between items-center my-auto"
      >
        <MdMenu className="block w-8 h-8" />
        <UimmIcon className="block w-8 h-8" />
      </button>
      <div
        className={`${
          process.env.NEXT_API_DOMAIN ===
          "https://api.catalogue-pole-formation-uimm-champagne-ardenne.fr/"
            ? "bg-uimm-orange"
            : "bg-uimm-blue-3"
        } transition-all grid items-center xl:items-start fixed xl:flex xl:flex-col z-[80] justify-between h-screen ${
          sidebarActive
            ? "min-w-[100vw] xl:min-w-64 p-2 xl:p-4 translate-x-0"
            : "min-w-9 p-2 xl:min-w-14 xl:p-4 -translate-x-[300px] xl:translate-x-0"
        } transition-all duration-100 `}
      >
        <div
          className={`${
            !sidebarActive
              ? " space-y-6 xl:space-y-8 3xl:space-y-10"
              : "xl:space-y-2 min-h-[70%] flex justify-around xl:block space-y-4 flex-wrap items-start xl:min-h-[75%] w-[95vw] xl:w-auto"
          } justify-center overflow-y-scroll max-h-[70vh] hide-sidebar`}
        >
          <div className=" items-center hidden xl:flex space-x-2 justify-start">
            <MdMenu
              className="text-uimm-gray-3 visible -translate-x-[2px] w-8 h-8 block xl:w-8 xl:h-8 mr-[0.5px] cursor-pointer my-auto"
              onClick={() => setSidebarActive(!sidebarActive)}
            />
            <p
              className={`text-white font-semibold ${
                sidebarActive ? "bloc" : "hidden"
              }`}
            >
              AGILe
            </p>
          </div>

          <div
            className={` grid gap-4 xl:gap-2 ${
              sidebarActive ? "grid-cols-2 xl:grid-cols-1" : ""
            }`}
          >
            {items.map((item, index) => {
              return (
                <div key={index} className={`text-uimm-white font-semibold `}>
                  {sidebarActive && !item.disabled ? (
                    <>
                      <div className="h-[0.5px] hidden xl:block w-[95%] mx-auto mb-2 3xl:my-2 bg-uimm-gray-3"></div>
                      <h3 className="mb-2 ">{item.title}</h3>
                    </>
                  ) : null}
                  <ul className={`space-y-2 ${sidebarActive ? "ml-2" : ""}`}>
                    {item.links.map((link, index) => {
                      if (link.disabled) {
                        return null;
                      }
                      return (
                        <li key={index} className="group relative ">
                          <Link
                            href={!link.disabled ? link.href : "#"}
                            onClick={() => setSidebarActive(false)}
                          >
                            <div className="flex items-center ml-[1px] space-x-2 xl:space-x-2">
                              <div
                                className={
                                  sidebarActive &&
                                  pathname.split("/")[2] !==
                                    link.href.split("/")[2]
                                    ? "opacity-100"
                                    : pathname.split("/")[2] ===
                                      link.href.split("/")[2]
                                    ? "opacity-100"
                                    : "opacity-40 "
                                }
                              >
                                {link.icon}
                              </div>
                              {sidebarActive && (
                                <span className="text-uimm-gray-3 text-sm">
                                  {link.text}
                                </span>
                              )}
                            </div>
                          </Link>
                          {!sidebarActive ? (
                            <p className="group-hover:block z-50 text-uimm-gray-1 absolute w-auto hidden !text-[16px] text-nowrap border-2 border-uimm-gray-1 px-4 py-0.5 left-full font-semibold  bg-white rounded-md -top-1/4">
                              {link.text}
                            </p>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
        {process.env.NEXT_API_DOMAIN ==
        "https://api.catalogue-pole-formation-uimm-champagne-ardenne.fr/" ? (
          <div
            className={` bg-uimm-orange font-bold mr-[100%] w-2 relative text-uimm-white justify-center ${
              sidebarActive ? "-translate-y-32" : ""
            }`}
          >
            <p className="absolute top-0 -translate-x-[40%] w-[150px] -rotate-90 ">
              Espace de test
            </p>
          </div>
        ) : null}
        <div
          className={`${
            process.env.NEXT_API_DOMAIN ==
            "https://api.catalogue-pole-formation-uimm-champagne-ardenne.fr/"
              ? "bg-uimm-orange"
              : "bg-uimm-blue-3"
          } z-[999] ${sidebarActive ? "pr-12" : null}`}
        >
          <ul
            className={`space-y-3  grid justify-center ${
              sidebarActive ? "ml-3" : "ml-[0.5px]"
            }`}
          >
            {bottomLinks.map((link, index) => (
              <li key={index}>
                {link.onClick !== undefined ? (
                  <button onClick={link.onClick as any}>
                    <span className="flex items-center space-x-2">
                      {link.icon}
                      {sidebarActive && (
                        <span className="text-uimm-gray-3 text-sm">
                          {link.text}
                        </span>
                      )}
                    </span>
                  </button>
                ) : (
                  <Link href={link.href}>
                    <span className="flex items-center space-x-2">
                      {link.icon}
                      {sidebarActive && (
                        <span className="text-uimm-gray-3 text-sm">
                          {link.text}
                        </span>
                      )}
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
