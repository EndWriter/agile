import { BlocIcon } from "../../../../public/icons/fiches/BlocIcon";
import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";
import { CompetencesIcon } from "../../../../public/icons/fiches/CompetencesIcon";
import { ModulesIcon } from "../../../../public/icons/fiches/ModulesIcon";
import { ProgrammeIcon } from "../../../../public/icons/fiches/ProgrammeIcon";

/**
 * Composant fonctionnel TableFichesRC
 * @returns
 */
const TableFiches = () => {
    return (
        /**
         * Conteneur principal utilisant Flexbox pour aligner les éléments horizontalement
         */
        <div className="flex flex-row items-center justify-start space-x-6 text-sm">

            {/* Section pour les Programmes */}
            <div className="flex flex-row items-center space-x-2">
                <ProgrammeIcon className="w-4 h-4" />
                <p className="font-semibold w-36">83 Programmes client</p>
            </div>

            {/* Section pour les Certifications */}
            <div className="flex flex-row items-center space-x-2">
                <CertificationIcon className="w-4 h-4" />
                <p className="font-semibold w-28">61 Certifications</p>
            </div>

            {/* Section pour les Blocs */}
            <div className="flex flex-row items-center space-x-2">
                <BlocIcon className="w-4 h-4" />
                <p className="font-semibold w-16">314 Blocs</p>
            </div>

            {/* Section pour les Compétences */}
            <div className="flex flex-row items-center space-x-2">
                <CompetencesIcon className="w-4 h-4" />
                <p className="font-semibold w-28">452 Compétences</p>
            </div>

            {/* Section pour les Modules */}
            <div className="flex flex-row items-center space-x-2">
                <ModulesIcon className="w-4 h-4" />
                <p className="font-semibold w-24">1864 Modules</p>
            </div>
        </div>
    )
}

export default TableFiches;