export function renderElements(elements: JSX.Element[], 
  i:number, len: number, element: JSX.Element, 
  voidElement?: JSX.Element, maxLen?:number){
    while (i++ < len){
      elements.push(element)
    }
    while (i++ <= maxLen!){
      elements.push(voidElement!)
    }

    return elements
}