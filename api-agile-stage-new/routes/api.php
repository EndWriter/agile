<?php

use App\Enums\TokenAbility;
use App\Http\Controllers\Api\AllController;
use App\Http\Controllers\Api\Config\CertifierController;
use App\Http\Controllers\Api\Config\ConfigController;
use App\Http\Controllers\Api\Config\DomainController;
use App\Http\Controllers\Api\Config\FieldController;
use App\Http\Controllers\Api\Config\FunderController;
use App\Http\Controllers\Api\Config\PartnerController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\BlockController;
use App\Http\Controllers\Api\CertificationController;
use App\Http\Controllers\Api\ListController;
use App\Http\Controllers\Api\CsvController;
use App\Http\Controllers\Api\HistorieController;
use App\Http\Controllers\Api\ModuleController;
use App\Http\Controllers\Api\ProgramController;
use App\Http\Controllers\Api\readers\AllReaderController;
use App\Http\Controllers\Api\readers\BlockReaderController;
use App\Http\Controllers\Api\readers\ModuleReaderController;
use App\Http\Controllers\Api\readers\ProductReaderController;
use App\Http\Controllers\Api\readers\ProgramReaderController;
use App\Http\Controllers\Api\SimilarRelationController;
use App\Http\Controllers\Api\SkillController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CommercialChapterController;
use App\Http\Controllers\Api\Config\AccessLevelController;
use App\Http\Controllers\Api\Config\CertificationTypeController;
use App\Http\Controllers\Api\Config\SiteController;
use App\Http\Controllers\Api\Config\ContactController;
use App\Http\Controllers\Api\Config\HourTypeController;
use App\Http\Controllers\Api\Config\ModuleTypeController;
use App\Http\Controllers\Api\Config\SubDomainController;
use App\Http\Controllers\Api\ContractualChapterController;
use App\Http\Controllers\Api\FormationController;
use App\Http\Controllers\Api\MailController;
use App\Http\Controllers\Api\PdfFicheCommercialeController;
use App\Http\Controllers\Api\PdfFormationController;
use App\Http\Controllers\Api\PdfProductController;
use App\Http\Controllers\Api\PdfProgramController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\readers\CertificationReaderController;
use App\Http\Controllers\Api\readers\ExportReaderController;
use App\Http\Controllers\Api\readers\FormationReaderController;
use App\Http\Controllers\Api\readers\SkillReaderController;
use App\Models\AccessLevel;
use App\Http\Controllers\Api\ShowFather\ModuleFatherController;
use App\Http\Controllers\Api\ShowFather\SkillFatherController;
use App\Http\Controllers\Api\ShowFather\BlockFatherController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::prefix('/auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/otp', [AuthController::class, 'otp']);
    // Route::post('/register', [AuthController::class, 'register']);
    Route::post('/loginWithPassword', [AuthController::class, 'loginWithPassword']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::middleware(
            'ability:' . TokenAbility::ISSUE_ACCESS_TOKEN->value
        )->group(function () {
            Route::get('/refresh-token', [AuthController::class, 'refreshToken']);
        });

        Route::middleware(
            'ability:' . TokenAbility::ACCESS_API->value
        )->group(function () {
            Route::get('/me', [AuthController::class, 'me']);
            Route::delete('/logout', [AuthController::class, 'logout']);
        });
    });
});

Route::middleware('auth:sanctum')->group(function () {
    Route::middleware(
        'ability:' . TokenAbility::ACCESS_API->value
    )->group(function () {
        /** Authenticated endpoints */
        /** TODO : check user permissions */
        Route::prefix("/users")->group(function () {
            Route::get('/view/all/{page}', [UserController::class, 'getAll']);
            Route::get('/view/mail', [UserController::class, 'getMailUsers']);
            Route::get('/view/all/search/{searchable}/{page}', [UserController::class, 'getAllSearch']);
            Route::post('/create', [UserController::class, 'create']);
            Route::put('/update/{user}', [UserController::class, 'update']);
            Route::put('/rights/{user}/{right}/{right_level}', [UserController::class, 'update_rights']);
            Route::get('/archive/{id}', [UserController::class, 'archive']);
        });

        Route::prefix("/modules")->group(function () {
            Route::get('/view/all/{page}', [ModuleReaderController::class, 'getAll']);
            Route::get('/view/all/search/{searchable}/{page}', [ModuleReaderController::class, 'getAllSearch']);
            Route::get('/view/{module}', [ModuleReaderController::class, 'get']);
            Route::post('/view/multiple', [ModuleReaderController::class, 'getMultiple']);
            Route::get('/view/valide/{page}', [ModuleReaderController::class, 'getValide']);
            Route::get('/view/valide/search/{searchable}/{page}', [ModuleReaderController::class, 'getValideSearch']);
            Route::get('/father/skills/{id}/{page}', [ModuleFatherController::class, 'getModuleSkills']);
            Route::get('/father/blocks/{id}/{page}', [ModuleFatherController::class, 'getModuleBlocks']);
            Route::get('/father/certifications/{id}/{page}', [ModuleFatherController::class, 'getModuleCertifications']);
            Route::get('/father/skills/search/{id}/{searchable}/{page}', [ModuleFatherController::class, 'searchModuleSkills']);
            Route::get('/father/blocks/search/{id}/{searchable}/{page}', [ModuleFatherController::class, 'searchModuleBlocks']);
            Route::get('/father/certifications/search/{id}/{searchable}/{page}', [ModuleFatherController::class, 'searchModuleCertifications']);
        });
        // Route::delete('/delete/{module}', [ModuleController::class, 'delete']);
        Route::prefix("/skills")->group(function () {
            Route::get('/view/all/{page}', [SkillReaderController::class, 'getAll']);
            Route::get('/view/all/search/{searchable}/{page}', [SkillReaderController::class, 'getAllSearch']);
            Route::get('/view/{skill}', [SkillReaderController::class, 'get']);
            Route::post('/view/multiple', [SkillReaderController::class, 'getMultiple']);
            Route::get('/view/valide/{page}', [SkillReaderController::class, 'getValide']);
            Route::get('/view/valide/search/{searchable}/{page}', [SkillReaderController::class, 'getValideSearch']);
            Route::get('/father/blocks/{id}/{page}', [SkillFatherController::class, 'getSkillBlocks']);
            Route::get('/father/certifications/{id}/{page}', [SkillFatherController::class, 'getSkillCertifications']);
            Route::get('/father/blocks/search/{id}/{searchable}/{page}', [SkillFatherController::class, 'searchSkillBlocks']);
            Route::get('/father/certifications/search/{id}/{searchable}/{page}', [SkillFatherController::class, 'searchSkillCertifications']);

            // Route::delete('/delete/{skill}', [SkillController::class, 'delete']);
        });


        Route::prefix("/blocks")->group(function () {
            Route::get('/view/all/{page}', [BlockReaderController::class, 'getAll']);
            Route::get('/view/{block}', [BlockReaderController::class, 'get']);
            Route::post('/view/multiple', [BlockReaderController::class, 'getMultiple']);
            Route::get('/view/valide/{page}', [BlockReaderController::class, 'getValide']);
            Route::get('/view/all/search/{searchable}/{page}', [BlockReaderController::class, 'getAllSearch']);
            Route::get('/view/valide/search/{searchable}/{page}', [BlockReaderController::class, 'getValideSearch']);
            Route::get('/father/certifications/{id}/{page}', [BlockFatherController::class, 'getBlockCertifications']);
            Route::get('/father/certifications/search/{id}/{searchable}/{page}', [BlockFatherController::class, 'searchBlockCertifications']);
            // Route::delete('/delete/{skill}', [BlockController::class, 'delete']);
        });

        Route::prefix("/certifications")->group(function () {
            Route::get('/view/all/{page}', [CertificationReaderController::class, 'getAll']);
            Route::get('/view/{certification}', [CertificationReaderController::class, 'get']);
            Route::get('/view/all/search/{searchable}/{page}', [CertificationReaderController::class, 'getAllSearch']);
        });

        Route::middleware(['auth:sanctum', 'content'])->group(function () {

            Route::prefix("/modules")->group(function () {
                Route::post('/create', [ModuleController::class, 'create']);
                Route::post('/update/{module}', [ModuleController::class, 'update']);
                Route::get('/status/{module}/{type}', [ModuleController::class, 'changeStatus']);
                Route::post('/duplicate/{module}', [ModuleController::class, 'duplicate']);
                Route::get('/view/form/builder', [ModuleReaderController::class, 'getModuleForm']);
            });
            // Route::delete('/delete/{module}', [ModuleController::class, 'delete']);
            Route::prefix("/skills")->group(function () {
                Route::post('/create', [SkillController::class, 'create']);
                Route::post('/update/{skill}', [SkillController::class, 'update']);
                Route::get('/status/{skill}/{type}', [SkillController::class, 'changeStatus']);
                Route::post('/duplicate/{skill}', [SkillController::class, 'duplicate']);
                // Route::delete('/delete/{skill}', [SkillController::class, 'delete']);
            });

            Route::prefix("/blocks")->group(function () {
                Route::post('/create', [BlockController::class, 'create']);
                Route::post('/update/{block}', [BlockController::class, 'update']);
                Route::get('/status/{block}/{type}', [BlockController::class, 'changeStatus']);
                Route::post('/duplicate/{block}', [BlockController::class, 'duplicate']);
                // Route::delete('/delete/{skill}', [BlockController::class, 'delete']);
            });

            Route::prefix("/certifications")->group(function () {
                Route::post('/create', [CertificationController::class, 'create']);
                Route::post('/update/{certification}', [CertificationController::class, 'update']);
                Route::get('/status/{certification}/{type}', [CertificationController::class, 'changeStatus']);
                Route::post('/duplicate/{certification}', [CertificationController::class, 'duplicate']);
            });

            Route::prefix("/formations")->group(function () {
                Route::post('/create', [FormationController::class, 'create']);
                Route::post('/update/{formation}', [FormationController::class, 'update']);
                Route::get('/status/{formation}/{type}', [FormationController::class, 'changeStatus']);
                Route::post('/duplicate/{formation}', [FormationController::class, 'duplicate']);
            });
        });

        Route::get('exports', [ExportReaderController::class, 'getExportNames']);
        /* EXPORT PART */
        Route::middleware(['auth:sanctum', 'export'])->group(function () {
            Route::get('exports/view/all/{page}', [ExportReaderController::class, 'getExport']);
            Route::get('exports/view/all/search/{searchable}/{page}', [ExportReaderController::class, 'getSearchExport']);
            Route::get('exports/update/{product}/{exportName}', [ProductController::class, 'updateExport']);
        });

        /* FORMATIONS PART */
        Route::prefix("/formations")->group(function () {
            Route::get('/view/all/{page}', [FormationReaderController::class, 'getAll']);
            Route::get('/view/{formation}', [FormationReaderController::class, 'get']);
            Route::get('/view/valide/{page}', [FormationReaderController::class, 'getValide']);
            Route::get('/view/valide/search/{searchable}/{page}', [FormationReaderController::class, 'getValideSearch']);
            Route::get('/view/all/search/{searchable}/{page}', [FormationReaderController::class, 'getSearch']);
            Route::get('/view/form/builder', [FormationReaderController::class, 'getFormationForm']);
        });

        /* PRODUCT PART */

        Route::prefix("/products")->group(function () {
            Route::get('/view/all/{page}', [ProductReaderController::class, 'getAll']);
            Route::get('/view/valide/{page}', [ProductReaderController::class, 'getValide']);
            Route::get('/view/valide/search/{searchable}/{page}', [ProductReaderController::class, 'getValideSearch']);
            Route::get('/view/all/search/{searchable}/{page}', [ProductReaderController::class, 'getSearch']);
            Route::get('/view/{product}', [ProductReaderController::class, 'get']);
            Route::post('/view/multiple', [ProductReaderController::class, 'getMultiple']);
            Route::post('/view/multiple/commercials', [ProductReaderController::class, 'getMultipleWithCommercials']);
            Route::get('/view/form/builder', [ProductReaderController::class, 'getProductForm']);
            Route::get('/view/form/builder/custom', [ProductReaderController::class, 'getConfigurableProductForm']);
        });



        Route::middleware(['auth:sanctum', 'product'])->group(function () {
            Route::prefix("/products")->group(function () {
                Route::post('/create', [ProductController::class, 'create']);
                Route::post('/update/{product}', [ProductController::class, 'update']);
                Route::get('/status/{product}/{type}', [ProductController::class, 'changeStatus']);
                Route::post('/duplicate/{product}', [ProductController::class, 'duplicate']);
                // Route::delete('/delete/{skill}', [CertificationController::class, 'delete']);
            });
        });

        Route::prefix("/programs")->group(function () {
            Route::get('/view/all/{page}', [ProgramReaderController::class, 'getAll']);
            Route::get('/view/all/search/{searchable}/{page}', [ProgramReaderController::class, 'getAllSearch']);
            Route::get('/view/{programs}', [ProgramReaderController::class, 'get']);
            // Route::delete('/delete/{skill}', [CertificationController::class, 'delete']);
        });
        Route::middleware(['auth:sanctum', 'offer'])->group(function () {
            Route::prefix("/programs")->group(function () {
                Route::post('/create', [ProgramController::class, 'create']);
                Route::post('/update/{program}', [ProgramController::class, 'update']);
                Route::get('/status/{programs}/{type}', [ProgramController::class, 'changeStatus']);
                Route::get('/commercial_status/{programs}/{type}', [ProgramController::class, 'changeCommercialStatus']);
                Route::post('/duplicate/{program}', [ProgramController::class, 'duplicate']);
                Route::put('/update/setting/{program}', [ProgramController::class, 'updateSetting']);
                // Route::delete('/delete/{skill}', [CertificationController::class, 'delete']);
            });
        });


        Route::prefix("/fiche-commerciale")->group(function () {
            Route::get('/view/all/{page}', [CommercialChapterController::class, 'getAll']);
            Route::get('/view/valide/{page}', [CommercialChapterController::class, 'getValide']);
            Route::get('/view/valide/search/{searchable}/{page}', [CommercialChapterController::class, 'getValideSearch']);
            Route::get('/view/all/search/{searchable}/{page}', [CommercialChapterController::class, 'getAllSearch']);
            Route::post('/view/multiple', [CommercialChapterController::class, 'getMultiple']);
            Route::get('/view/{commercialChapter}', [CommercialChapterController::class, 'get']);
        });

        Route::middleware(['auth:sanctum', 'commercial'])->group(function () {
            Route::prefix("/fiche-commerciale")->group(function () {
                Route::post("/create", [CommercialChapterController::class, 'create']);
                Route::post("/update/{commercialChapter}", [CommercialChapterController::class, 'update']);
                Route::post("/duplicate/{commercialChapter}", [CommercialChapterController::class, 'duplicate']);
                Route::get('/status/{commercialChapter}/{type}', [CommercialChapterController::class, 'changeStatus']);
                Route::put('/update/setting/{commercialChapter}', [CommercialChapterController::class, 'updateSetting']);
            });
        });

        Route::prefix("/fiche-contractuelle")->group(function () {
            Route::get('/view/all/{page}', [ContractualChapterController::class, 'getAll']);
            Route::get('/view/valide/{page}', [ContractualChapterController::class, 'getValide']);
            Route::get('/view/valide/search/{searchable}/{page}', [ContractualChapterController::class, 'getValideSearch']);
            Route::get('/view/all/search/{searchable}/{page}', [ContractualChapterController::class, 'getAllSearch']);
            Route::post('/view/multiple', [ContractualChapterController::class, 'getMultiple']);
            Route::get('/view/{contractualChapter}', [ContractualChapterController::class, 'get']);
        });

        Route::middleware(['auth:sanctum', 'commercial'])->group(function () {
            Route::prefix("/fiche-contractuelle")->group(function () {
                Route::post("/create", [ContractualChapterController::class, 'create']);
                Route::post("/update/{contractualChapter}", [ContractualChapterController::class, 'update']);
                Route::post("/duplicate/{contractualChapter}", [ContractualChapterController::class, 'duplicate']);
                Route::get('/status/{contractualChapter}/{type}', [ContractualChapterController::class, 'changeStatus']);
                Route::put('/update/setting/{contractualChapter}', [ContractualChapterController::class, 'updateSetting']);
            });
        });

        // Route::put('/search/{type}/{valide}', [HelperController::class, 'search']);
        // Route::put('/filter/{type}/{filterKeys}/{value}/{valide}', [FilterController::class, 'filter']);

        Route::prefix('csv')->group(function (): void {
            Route::get('/{type}', [CsvController::class, 'download']);
        });

        Route::prefix("/history")->group(function () {
            Route::get('/get/{type}/{product}', [HistorieController::class, 'get']);
        });

        Route::prefix("/program_chapters")->group(function () {
            Route::get('/view/{programChapter}', [ProgramController::class, 'getProgramChapter']);
        });

        Route::prefix("/all")->group(function () {
            Route::get('/view/{page}', [AllReaderController::class, 'getAll']);
            Route::get('/view/search/{searchable}/{page}', [AllReaderController::class, 'getAllSearch']);
        });

        Route::prefix("/config")->group(function () {
            Route::get('/global', [ConfigController::class, 'getConfig']);
            Route::get('/funders', [FunderController::class, 'getFunders']);
            Route::get('/partners', [PartnerController::class, 'getPartners']);
            Route::get('/contacts', [ContactController::class, 'getContacts']);
            Route::get('/sites', [SiteController::class, 'getSites']);
            Route::get('/admin_sites', [SiteController::class, 'getAdminSites']);
            Route::get('/clients', [ListController::class, 'getClients']);
            Route::get('/authors', [ListController::class, 'getAuthors']);
            Route::get('/certifiers', [CertifierController::class, 'getCertifiers']);
            Route::get('/sub_domains', [SubDomainController::class, 'getSubDomains']);
            Route::get('/domains', [DomainController::class, 'getDomains']);
            Route::get('/public', [ListController::class, 'getPublic']);
            Route::get('/teaching_modality', [ListController::class, 'getTeachingModalities']);
            Route::get('/teaching_modality_type', [ListController::class, 'getTeachingModalitieTypes']);
            Route::get('/price_type', [ListController::class, 'getPriceTypes']);
            Route::get('/certification_types', [CertificationTypeController::class, 'getCertificationTypes']);
            Route::get('/module_types', [ModuleTypeController::class, 'getModuleTypes']);
            Route::get('/hour_types', [HourTypeController::class, 'getHourTypes']);
            Route::get('/field_types/custom', [FieldController::class, 'getConfigurableFieldType']);
            Route::get('/access_levels', [AccessLevelController::class, 'getAccessLevels']);
        });

        Route::middleware(['auth:sanctum', 'admin'])->group(function () {
            Route::prefix("/config")->group(function () {
                // CREATE ROUTES
                Route::post('/funders/create', [FunderController::class, 'createFunder']);
                Route::post('/partners/create', [PartnerController::class, 'createPartner']);
                Route::post('/sites/create', [SiteController::class, 'createSite']);
                Route::post('/admin_sites/create', [SiteController::class, 'createAdminSite']);
                Route::post('/certifiers/create', [CertifierController::class, 'createCertifier']);
                Route::post('/contacts/create', [ContactController::class, 'createContact']);
                Route::post('/sub_domains/create', [SubDomainController::class, 'createSubDomain']);
                Route::post('/domains/create', [DomainController::class, 'createDomain']);
                Route::post('/certification_types/create', [CertificationTypeController::class, 'createCertificationType']);

                // UPDATE ROUTES
                Route::post('/sites/update/{site}', [SiteController::class, 'updateSite']);
                Route::post('/funders/update/{funder}', [FunderController::class, 'updateFunder']);
                Route::post('/partners/update/{partner}', [PartnerController::class, 'updatePartner']);
                Route::post('/admin_sites/update/{adminSite}', [SiteController::class, 'updateAdminSite']);
                Route::post('/certifiers/update/{certifier}', [CertifierController::class, 'updateCertifier']);
                Route::post('/contacts/update/{contact}', [ContactController::class, 'updateContact']);
                Route::post('/sub_domains/update/{sub_domain}', [SubDomainController::class, 'updateSubDomain']);
                Route::post('/domains/update/{domain}', [DomainController::class, 'updateDomain']);
                Route::post('/certification_types/update/{certification_type}', [CertificationTypeController::class, 'updateCertificationType']);
                Route::post('/global/update', [ConfigController::class, 'updateConfig']);
                Route::post('/field_types/update/{id}', [FieldController::class, 'updateFieldType']);
                Route::post('/field_types/custom/update/{id}', [FieldController::class, 'updateConfigurableFieldType']);

                // DELETE ROUTES
                Route::delete('/funders/delete/{funder}', [FunderController::class, 'deleteFunder']);
                Route::delete('/partners/delete/{partner}', [PartnerController::class, 'deletePartner']);
                Route::delete('/sites/delete/{site}', [SiteController::class, 'deleteSite']);
                Route::delete('/admin_sites/delete/{adminSite}', [SiteController::class, 'deleteAdminSite']);
                Route::delete('/certifiers/delete/{certifier}', [CertifierController::class, 'deleteCertifier']);
                Route::delete('/contacts/delete/{contact}', [ContactController::class, 'deleteContact']);
                Route::delete('/sub_domains/delete/{sub_domain}', [SubDomainController::class, 'deleteSubDomain']);
                Route::delete('/domains/delete/{domain}', [DomainController::class, 'deleteDomain']);
                Route::delete('/certification_types/delete/{certification_type}', [CertificationTypeController::class, 'deleteCertificationType']);
            });
        });


        Route::prefix('/similar')->group(function () {
            Route::get('/products/exclude/{id}/{domain}/{qualificationLevel}/{page}', [SimilarRelationController::class, 'getWithoutSimilar']);
            Route::get('/products/exclude/{id}/{domain}/{qualificationLevel}/search/{searchable}/{page}', [SimilarRelationController::class, 'getWithoutSimilarSearch']);
        });

        Route::middleware(['auth:sanctum', 'product'])->group(function () {
            Route::prefix('/similar')->group(function () {
                Route::put('/products', [SimilarRelationController::class, 'get']);
            });
        });

        Route::prefix("/pdf")->group(function () {
            Route::post('/link/program/{token}', [PdfProgramController::class, 'program_pdf']);
            Route::post('/formation', [PdfFormationController::class, 'formation_pdf']);
            Route::post('/product', [PdfProductController::class, 'product_pdf']);
            Route::post('/program', [PdfProgramController::class, 'program_pdf']);
            Route::post('/fiche-commerciale/{isFromProgram}', [PdfFicheCommercialeController::class, 'fiche_commerciale_pdf']);
            Route::post('/cover', [PdfProgramController::class, 'cover_pdf']);
            Route::post('/duration', [PdfProgramController::class, 'duration_pdf']);
        });

        Route::prefix("/signal")->group(function () {
            Route::post('/error', [MailController::class, 'testSendMail']);
        });

        Route::get('/export/bgf/products', [\App\Http\Controllers\Api\Export\BgfController::class, 'products']);
        Route::get('/export/catalog/zip', [\App\Http\Controllers\Api\Export\CatalogController::class, 'zip']);
        Route::get('/export/inter/csv', [\App\Http\Controllers\Api\Export\InterController::class, 'csv']);
    });
});

Route::prefix("/external")->group(function () {
    /* External Services with token API */
    Route::middleware('authExternal')->group(function () {
        Route::prefix("/nodevo")->group(function () {
            Route::get('/products', [\App\Http\Controllers\Api\External\Nodevo\ProductController::class, 'index']);
        });
    });
});
