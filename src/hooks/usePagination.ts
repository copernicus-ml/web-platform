import { useState } from "react";

type PageInfo = {
  currPage: number;
  startIdx: number;
  endIdx: number;
};

export const usePagination = (size: number, numPerPage: number) => {
  const numPages = Math.ceil(size / numPerPage);
  const [page, setPage] = useState<PageInfo>({
    currPage: 1,
    startIdx: 0,
    endIdx: numPerPage,
  });

  const toPage = (targetPage: number) => {
    setPage((prev) => {
      if (targetPage === prev.currPage) return prev;
      const validPage = Math.max(Math.min(targetPage, numPages), 1);
      const startIdx = (validPage - 1) * numPerPage;
      const endIdx = startIdx + numPerPage - 1;
      return { currPage: validPage, startIdx, endIdx };
    });
  };

  const toNext = () => {
    setPage((prev) => {
      const validPage = Math.max(Math.min(prev.currPage + 1, numPages), 1);
      if (validPage === prev.currPage) return prev;
      const startIdx = (validPage - 1) * numPerPage;
      const endIdx = startIdx + numPerPage - 1;
      return { currPage: validPage, startIdx, endIdx };
    });
  };

  const toPrev = () => {
    setPage((prev) => {
      const validPage = Math.max(Math.min(prev.currPage - 1, numPages), 1);
      if (validPage === prev.currPage) return prev;
      const startIdx = (validPage - 1) * numPerPage;
      const endIdx = startIdx + numPerPage - 1;
      return { currPage: validPage, startIdx, endIdx };
    });
  };

  return { page, numPages, toPage, toNext, toPrev };
};
