import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { formatNumber } from '@automattic/number-formatters';
import { createInterpolateElement } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import './usage-counter.scss';
/**
 * UsageCounter component
 * @param {UsageCounterProps} props - The component properties.
 * @return {ReactElement} - rendered component.
 */
export default function UsageCounter({ currentLimit, currentUsage, cost }) {
    const requestsBalance = currentLimit - currentUsage;
    const requestsNeeded = createInterpolateElement(sprintf(
    // Translators: %s is the formatted cost of one image.
    __('Requests needed: <counter>%s</counter>', 'jetpack-ai-client'), formatNumber(cost)), {
        counter: _jsx("span", {}),
    });
    const requestsAvailable = createInterpolateElement(sprintf(
    // Translators: %s is the formatted current requests balance.
    __('Requests available: <counter>%s</counter>', 'jetpack-ai-client'), formatNumber(requestsBalance)), {
        counter: requestsBalance < cost ? (_jsx("span", { className: "ai-assistant-featured-image__usage-counter-no-limit" })) : (_jsx("strong", {})),
    });
    return (_jsxs("div", { className: "ai-assistant-featured-image__usage-counter", children: [_jsx("span", { children: requestsNeeded }), _jsx("span", { children: requestsAvailable })] }));
}
