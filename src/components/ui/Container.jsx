
const Container = ({ children, as: Tag = "div", className }) => {
    return (<Tag className={`w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 ${className}`}>
        {children}
    </Tag>)
}

export default Container