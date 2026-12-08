/*---------------------------------------------------------------------------------------
  paintings - PAINTINGS PAGINATION
  ---------------------------------------------------------------------------------------
  * displays the pagination tabs
  * 
  * sub-component for the <PaintingsCatalog> component
  * 
  * guided by: https://heroui.com/en/docs/react/components/pagination
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *    ...
  *    <PaintingsCatalog>  
  *      ...    
  *      <PaintingsPagination> ---> you are here
  *    </PaintingsCatalog>
  *    ...
  * 
  * the component receives the following props:
  * - page:   value for the page state
  * - setter: setter for the page state
  * - total:  number (integer) of total pages in the paintings array
  ---------------------------------------------------------------------------------------*/
import { Pagination } from "@heroui/react";

const PaintingsPagination = (props) => {
  const linkClass = "bg-purple hover:bg-light-purple font-normal text-base text-off-white";
  const activeClass = "bg-darkest-blue hover:bg-dark-blue border border-lightest-blue font-normal text-base text-yellow px-4 py-2";

  const getPageNumbers = () => {
    const pages = [];
    const page = props.page;
    const totalPages = props.total;

    pages.push(1);
    if (page > 3) {
      pages.push("ellipsis");
    }
    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) {
      pages.push("ellipsis");
    }
    pages.push(totalPages);
    return pages;
  };

  return (
    <Pagination className="justify-center">
      <Pagination.Content>
        <Pagination.Item >
          <Pagination.Previous className={linkClass} isDisabled={props.page === 1} onPress={() => props.setter((p) => p - 1)}>
            <Pagination.PreviousIcon />
          </Pagination.Previous>
        </Pagination.Item>
        {getPageNumbers().map((p, i) =>
          p === "ellipsis" ? (
            <Pagination.Item key={`ellipsis-${i}`}>
              <Pagination.Ellipsis />
            </Pagination.Item>
          ) : (
            <Pagination.Item key={p}>
              <Pagination.Link className={p == props.page ? activeClass : linkClass} isActive={p === props.page} onPress={() => props.setter(p)}>
                {p}
              </Pagination.Link>
            </Pagination.Item>
          ),
        )}
        <Pagination.Item>
          <Pagination.Next className={linkClass} isDisabled={props.page === props.total} onPress={() => props.setter((p) => p + 1)}>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}

export default PaintingsPagination;