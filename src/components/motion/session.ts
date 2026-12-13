// Whether the first page of this visit has been set up yet. On that first page, content was
// painted by the server before any script ran, so entrances must not hide what is already
// visible. Pages reached by client navigation are set up before they paint and can animate freely.

let firstPageDone = false;

export const isFirstPage = () => !firstPageDone;
export const markFirstPageDone = () => {
  firstPageDone = true;
};
