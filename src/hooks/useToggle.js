import { useCallback, useState } from "react"

const useToggle = (initial = false) => {

    const [isOpen, setIsOpen] = useState(initial);

    const toggle = useCallback(() => { setIsOpen(p => !p) }, []);
    const open = useCallback(() => { setIsOpen(true) }, []);
    const close = useCallback(() => { setIsOpen(false) }, []);

    return { isOpen, toggle, open, close }
}

export default useToggle