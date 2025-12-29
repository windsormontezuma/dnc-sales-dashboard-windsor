 /**
 * Convert text from highlight api
 * @param pixels - Text to be converted
 * @returns Converted text
 */
export function highlightTextConverter(text: string): string {
    switch (text) {
        case 'alert':
            return 'Meta longe de ser batida'
        case 'sucess':
            return 'Meta batida com sucesso'
        case 'warning':
            return 'Meta quase batida'
        default:
            return ' sem dados no momento'
    }
}