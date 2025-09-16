
export default function Dropdown({title,options,onChangeCategory}){
    // console.log(options)
    return(
        <div className="select mr-4">
            <select  defaultValue="0"  onChange={onChangeCategory}  name="format" id="format">
                <option value="0" disabled>
                  {title}
                </option>
                {options.map((option,index)=>(
                    <option key={index} value={option} >
                       {option.toUpperCase()}
                    </option>
                ))}
            </select>
        </div>
    )
}