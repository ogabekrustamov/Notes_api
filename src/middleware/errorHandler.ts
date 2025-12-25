
import { Request, Response, NextFunction } from 'express';

// Custom error class
    export class ApiError extends Error {
    statusCode: number;
    
    constructor(statusCode: number, message: string) {
        super(message);
        this.statusCode = statusCode;
    }
    }

    // 404 handler for undefined routes
    export const notFoundHandler = (req: Request, res: Response, next: NextFunction): void => {
    res.status(404).json({
        success: false,
        error: `Route ${req.method} ${req.originalUrl} not found.`
    });
    };

    // Global error handler
    export const globalErrorHandler = (
    err: Error | ApiError,
    req: Request,
    res: Response,
    next: NextFunction
    ): void => {
    console.error('Error:', err.message);

    if (err instanceof ApiError) {
        res.status(err.statusCode).json({
        success: false,
        error: err.message
        });
        return;
    }

    // Handle unexpected errors
    res.status(500).json({
        success: false,
        error: 'Internal server error. Something went wrong.'
    });
    };