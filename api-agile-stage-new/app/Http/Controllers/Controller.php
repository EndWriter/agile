<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller as BaseController;
use Symfony\Component\HttpFoundation\Response;

/**
 * @OA\Info(
 *      version="1.0.0",
 *      title="OpenApi Documentation",
 *      description="",
 *      @OA\License(
 *          name="Apache 2.0",
 *          url="https://www.apache.org/licenses/LICENSE-2.0.html"
 *      )
 * )
 *
 * @OA\Server(
 *      url=L5_SWAGGER_CONST_HOST,
 *      description="API"
 * )
 *
 * @OA\SecurityScheme(
 *    securityScheme="bearerAuth",
 *    type="http",
 *    scheme="bearer"
 * )
 */
class Controller extends BaseController
{
    use AuthorizesRequests, ValidatesRequests;

    protected final function created($data) : JsonResponse
    {
        return response()->json($data, Response::HTTP_CREATED);
    }

    protected final function success($data) : JsonResponse
    {
        return response()->json($data, Response::HTTP_OK);
    }

    protected final function noContent() : JsonResponse
    {
        return response()->json(null, Response::HTTP_NO_CONTENT);
    }

    protected final function errorApi(
        string $error,
        $statusCode = Response::HTTP_INTERNAL_SERVER_ERROR
    ) : JsonResponse
    {
        $response = [
            'error' => trans('errors.' . $error),
        ];

        return response()->json($response, $statusCode);
    }

    protected final function notFound(string $message) : JsonResponse
    {
        return $this->errorApi($message,  Response::HTTP_NOT_FOUND);
    }

    protected final function forbidden(string $message) : JsonResponse
    {
        return $this->errorApi($message, Response::HTTP_FORBIDDEN);
    }

    protected final function conflict(string $message) : JsonResponse
    {
        return $this->errorApi($message, Response::HTTP_CONFLICT);
    }

    protected final function badRequest(string $message) : JsonResponse
    {
        return $this->errorApi($message, Response::HTTP_BAD_REQUEST);
    }

    protected final function unauthorized(string $message) : JsonResponse
    {
        return $this->errorApi($message, Response::HTTP_UNAUTHORIZED);
    }

    protected final function unProcessableEntity(string $message) : JsonResponse
    {
        return $this->errorApi($message, Response::HTTP_UNPROCESSABLE_ENTITY);
    }
}
