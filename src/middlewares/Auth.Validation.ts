import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export const ValidateRequest = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if(errors.isEmpty()){
        return next();
    }

    const extractedErrors: object[] = [];
    errors.array().forEach((err) => {
        if ('path' in err) {
            extractedErrors.push({ [err.path]: err.msg });
            return;
        }

        extractedErrors.push({ message: err.msg });
    });

    return res.status(422).json({
        errors: extractedErrors,
    });
}
