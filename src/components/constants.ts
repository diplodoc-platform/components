export const ROOT_ELEMENT_SELECTOR = '#storybook-root';
export const BASE_URL = process.env.BASE_URL ?? 'http://localhost:6006';
export const DOC_PAGE_URL =
    BASE_URL + '/iframe.html?args=&id=pages-document--document&viewMode=story';
export const DOC_PAGE_MOBILE_URL =
    BASE_URL + '/iframe.html?args=Mobile:true&id=pages-document--document&viewMode=story';
export const DOC_PAGE_SUMMARY_MOBILE_URL =
    BASE_URL + '/iframe.html?id=pages-document--with-summary&viewMode=story';
export const DOC_PAGE_SUMMARY_ONLY_MOBILE_URL =
    BASE_URL + '/iframe.html?id=pages-document--with-summary-only&viewMode=story';
export const DOC_PAGE_GALLERY_URL =
    BASE_URL + '/iframe.html?args=&id=pages-docpagegallery--doc-page-gallery&viewMode=story';
export const DOC_PAGE_HIDDEN_URL =
    BASE_URL + '/iframe.html?args=&id=pages-docpagehidden--doc-page-hidden&viewMode=story';
export const DOC_LEADING_PAGE_URL =
    BASE_URL + '/iframe.html?args=&id=pages-leading--leading&viewMode=story';
export const DOC_LEADING_PAGE_HIDDEN_URL =
    BASE_URL + '/iframe.html?args=&id=pages-leadinghidden--leading-hidden&viewMode=story';
export const DOC_PAGE_HEADER_HIDDEN_URL =
    BASE_URL + '/iframe.html?args=HideTocHeader:true&id=pages-document--document&viewMode=story';
export const DOC_PAGE_HEADER_SHOWN_URL =
    BASE_URL + '/iframe.html?args=HideTocHeader:false&id=pages-document--document&viewMode=story';
export const DOC_PAGE_COLLAPSIBLE_TOC_URL =
    BASE_URL + '/iframe.html?args=CollapsibleToc:true&id=pages-document--document&viewMode=story';
export const DOC_PAGE_FEEDBACK_HIDDEN_URL =
    BASE_URL + '/iframe.html?args=HideFeedback:true&id=pages-document--document&viewMode=story';
export const DOC_PAGE_FEEDBACK_SHOWN_URL =
    BASE_URL + '/iframe.html?args=HideFeedback:false&id=pages-document--document&viewMode=story';
export const DOC_PAGE_MARKDOWN_ACTIONS_HIDDEN_URL =
    BASE_URL + '/iframe.html?args=MarkdownActions:none&id=pages-document--document&viewMode=story';
export const SEARCH_SUGGEST_URL =
    BASE_URL + '/iframe.html?id=components-searchsuggest--search-suggest&viewMode=story';
export const SEARCH_PAGE_URL = BASE_URL + '/iframe.html?id=pages-search--search&viewMode=story';
export const ERROR_PAGE_URL =
    BASE_URL +
    '/iframe.html?args=ErrorCode:403;Title:Page%20403;ReceiveAccessText:Custom%20link;ReceiveAccessUrl:access&id=pages-error--error&viewMode=story';
export const SEARCH_SUGGEST_WITH_AI_URL =
    BASE_URL + '/iframe.html?id=pages-searchsuggestwithai--search-suggest-with-ai&viewMode=story';
export const CONTRIBUTOR_AVATARS_URL =
    BASE_URL + '/iframe.html?id=components-contributoravatars--contributor-avatars&viewMode=story';
export const CUSTOM_FOOTER_URL =
    BASE_URL + '/iframe.html?id=components-customfooter--custom-footer&viewMode=story';
export const TAGS_URL = BASE_URL + '/iframe.html?id=components-tags--tags&viewMode=story';
export const TAGS_MOBILE_URL = BASE_URL + '/iframe.html?id=components-tags--mobile&viewMode=story';
export const SUMMARY_URL = BASE_URL + '/iframe.html?id=components-summary--summary&viewMode=story';
export const SUMMARY_MOBILE_URL =
    BASE_URL + '/iframe.html?id=components-summary--mobile&viewMode=story';
export const TAGS_FILTER_URL =
    BASE_URL + '/iframe.html?id=components-tagsfilter--tags-filter&viewMode=story';
export const TAGS_FILTER_MOBILE_URL =
    BASE_URL + '/iframe.html?id=components-tagsfilter--mobile&viewMode=story';
export const BACK_TO_TOP_URL =
    BASE_URL + '/iframe.html?id=components-backtotop--back-to-top&viewMode=story';
