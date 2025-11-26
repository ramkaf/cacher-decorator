import * as crypto from 'crypto';

function canonicalize(input: any): string {
    if (typeof input === 'object' && input !== null) {
        // Handle Arrays: Recursively canonicalize each element
        if (Array.isArray(input)) {
            const canonicalElements = input.map(canonicalize);
            return `[${canonicalElements.join(',')}]`;
        }

        // Handle Objects: Get keys, sort them, and recursively canonicalize values
        const sortedKeys = Object.keys(input).sort();
        const parts = sortedKeys.map(key => {
            // Key is stringified, then value is canonicalized
            return `${JSON.stringify(key)}:${canonicalize(input[key])}`;
        });
        return `{${parts.join(',')}}`;
    }

    // Handle primitives (string, number, boolean, null, undefined)
    // JSON.stringify is reliable and standard for these.
    return JSON.stringify(input);
}

export function generateInputHash(
    className: string, 
    functionName: string, 
    input: any
): string {
    const inputCanonicalString = canonicalize(input);
    const fullCanonicalString = `${className}::${functionName}::${inputCanonicalString}`;
    
    const hash = crypto.createHash('sha256')
        .update(fullCanonicalString, 'utf8')
        .digest('hex');

    return hash;
}

export function parseDurationToMs(duration: string | number): number {
    if (typeof duration === 'number') {
        return duration;
    }

    const matches = duration.match(/^(\d+)([smhdw])$/i);
    if (!matches) {
        console.warn(`Invalid TTL format: ${duration}. Using default.`);
        return 3600000;
    }

    const value = parseInt(matches[1], 10);
    const unit = matches[2].toLowerCase();

    switch (unit) {
        case 's': return value * 1000;
        case 'm': return value * 60 * 1000;
        case 'h': return value * 60 * 60 * 1000;
        case 'd': return value * 24 * 60 * 60 * 1000;
        case 'w': return value * 7 * 24 * 60 * 60 * 1000;
        default: return value * 1000; 
    }
}