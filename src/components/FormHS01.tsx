import { EmployeeData } from '../types';

export const FormHS01 = ({ data }: { data: EmployeeData }) => {
  return (
    <div className="bg-white text-black p-8 mx-auto font-serif" style={{ width: '210mm', minHeight: '297mm' }}>
      {/* TRANG BÌA */}
      <div className="text-center mb-12">
        <h2 className="font-bold text-lg leading-tight">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</h2>
        <h3 className="font-bold text-lg leading-tight mb-2">Độc lập - Tự do - Hạnh phúc</h3>
        <p className="border-b-[1.5px] border-black w-48 mx-auto mb-16"></p>
      </div>

      <div className="flex mb-16">
        <div className="w-[4cm] h-[6cm] border border-black flex items-center justify-center mr-12 shrink-0">
          <span className="text-sm text-center">Ảnh màu<br/>(4x6 cm)</span>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-[28px] font-bold mb-12 tracking-widest text-center">LÝ LỊCH VIÊN CHỨC</h1>
          <div className="space-y-6 text-[16px]">
             <div className="flex">
               <span className="w-48 inline-block">Họ và tên khai sinh:</span> 
               <span className="font-bold uppercase text-lg border-b border-dotted border-gray-400 flex-1">{data.fullName}</span>
             </div>
             <div className="flex">
               <span className="w-48 inline-block">Tên gọi khác:</span> 
               <span className="border-b border-dotted border-gray-400 flex-1">{data.otherName || '...................................................'}</span>
             </div>
             <div className="flex gap-4">
                <div className="flex-1 flex">
                   <span className="w-48 inline-block">Ngày, tháng, năm sinh:</span>
                   <span className="border-b border-dotted border-gray-400 flex-1">{data.dob}</span>
                </div>
                <div className="w-48 flex">
                   <span className="w-32 inline-block">Giới tính (nam, nữ):</span>
                   <span className="border-b border-dotted border-gray-400 flex-1">{data.gender}</span>
                </div>
             </div>
             <div className="flex">
               <span className="w-48 inline-block">Quê quán:</span> 
               <span className="border-b border-dotted border-gray-400 flex-1">{data.hometown}</span>
             </div>
             <div className="flex">
               <span className="w-48 inline-block">Chức danh công tác hiện tại:</span> 
               <span className="border-b border-dotted border-gray-400 flex-1">{data.currentPosition}</span>
             </div>
             <div className="flex">
               <span className="w-64 inline-block">Cơ quan, đơn vị quản lý viên chức:</span> 
               <span className="border-b border-dotted border-gray-400 flex-1">{data.recruitAgency}</span>
             </div>
             <div className="flex">
               <span className="w-64 inline-block">Đơn vị sử dụng viên chức:</span> 
               <span className="border-b border-dotted border-gray-400 flex-1">{data.currentPosition}</span>
             </div>
          </div>
          <div className="mt-16 text-right">
             <span className="italic mr-2">Số hiệu viên chức:</span>
             <span className="border-b border-dotted border-gray-400 inline-block w-48">....................</span>
          </div>
        </div>
      </div>

      <div className="page-break"></div>

      {/* PHẦN I. SƠ LƯỢC LÝ LỊCH */}
      <h2 className="font-bold text-[18px] uppercase mb-6 text-center border-b border-black pb-2 inline-block mx-auto w-full">I. SƠ LƯỢC LÝ LỊCH</h2>
      <div className="space-y-4 text-[16px] leading-[1.6]">
        <div className="grid grid-cols-2 gap-4">
          <p>1) Họ và tên khai sinh: <span className="font-bold uppercase">{data.fullName}</span></p>
          <p>2) Tên gọi khác: <span className="border-b border-dotted border-gray-400 inline-block min-w-[200px]">{data.otherName || '................................'}</span></p>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <p className="col-span-2">3) Sinh ngày: <span className="inline-block border-b border-dotted border-gray-400 w-64">{data.dob}</span></p>
          <p>Giới tính (nam, nữ): <span className="inline-block border-b border-dotted border-gray-400 w-24">{data.gender}</span></p>
        </div>

        <p>4) Nơi sinh: <span className="border-b border-dotted border-gray-400">{data.birthPlace}</span></p>
        <p>5) Quê quán: <span className="border-b border-dotted border-gray-400">{data.hometown}</span></p>
        
        <div className="grid grid-cols-2 gap-4">
          <p>6) Dân tộc: <span className="border-b border-dotted border-gray-400">{data.ethnicity}</span></p>
          <p>7) Tôn giáo: <span className="border-b border-dotted border-gray-400">{data.religion}</span></p>
        </div>

        <p>8) Nơi đăng ký hộ khẩu thường trú: <span className="border-b border-dotted border-gray-400">{data.permanentAddress}</span></p>
        <p>9) Nơi ở hiện nay: <span className="border-b border-dotted border-gray-400">{data.currentAddress}</span></p>
        <p>10) Nghề nghiệp khi được tuyển dụng: <span className="border-b border-dotted border-gray-400">{data.initialOccupation}</span></p>
        
        <div className="grid grid-cols-2 gap-4 mt-2">
           <p>11) Ngày tuyển dụng: <span className="border-b border-dotted border-gray-400">{data.recruitDate}</span></p>
           <p>Cơ quan, đơn vị tuyển dụng: <span className="border-b border-dotted border-gray-400">{data.recruitAgency}</span></p>
        </div>

        <p>12.1- Chức danh (chức vụ) công tác hiện tại: <span className="border-b border-dotted border-gray-400">{data.currentPosition}</span></p>
        <p>12.2- Chức danh (chức vụ) kiêm nhiệm: <span className="border-b border-dotted border-gray-400">{data.concurrentPosition}</span></p>
        
        <p>13) Công việc chính được giao: <span className="border-b border-dotted border-gray-400">{data.mainJob}</span></p>
        
        <div className="flex gap-4">
          <p className="flex-1">14) Chức danh nghề nghiệp viên chức: <span className="border-b border-dotted border-gray-400">{data.jobTitle}</span></p>
          <p className="w-48">Mã số: <span className="border-b border-dotted border-gray-400">{data.jobCode}</span></p>
        </div>
        <div className="flex gap-4 justify-between">
           <p>Bậc lương: <span className="border-b border-dotted border-gray-400">{data.salaryLevel}</span></p>
           <p>Hệ số: <span className="border-b border-dotted border-gray-400">{data.salaryCoefficient}</span></p>
           <p>Ngày hưởng: <span className="border-b border-dotted border-gray-400">{data.salaryDate}</span></p>
           <p>Phụ cấp chức vụ: <span className="border-b border-dotted border-gray-400">{data.salaryPosAllowance}</span></p>
           <p>Phụ cấp khác: <span className="border-b border-dotted border-gray-400">{data.salaryOtherAllowance}</span></p>
        </div>

        <p>15.1- Trình độ giáo dục phổ thông (đã tốt nghiệp lớp mấy/thuộc hệ nào): <span className="border-b border-dotted border-gray-400">{data.generalEducation}</span></p>
        <p>15.2- Trình độ chuyên môn cao nhất: <span className="border-b border-dotted border-gray-400">{data.highestEducation}</span></p>
        
        <div className="grid grid-cols-2 gap-4">
          <p>15.3- Lý luận chính trị: <span className="border-b border-dotted border-gray-400">{data.politicalTheory}</span></p>
          <p>15.4- Quản lý nhà nước: <span className="border-b border-dotted border-gray-400">{data.stateManagement}</span></p>
        </div>

        <p>15.5- Trình độ nghiệp vụ theo chuyên ngành: <span className="border-b border-dotted border-gray-400">{data.specializedTraining}</span></p>

        <div className="grid grid-cols-2 gap-4">
          <p>15.6- Ngoại ngữ: <span className="border-b border-dotted border-gray-400">{data.foreignLanguage}</span></p>
          <p>15.7- Tin học: <span className="border-b border-dotted border-gray-400">{data.computerSkill}</span></p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <p>16) Ngày vào Đảng CSVN: <span className="border-b border-dotted border-gray-400">{data.partyJoinDate}</span></p>
          <p>Ngày chính thức: <span className="border-b border-dotted border-gray-400">{data.partyOfficialDate}</span></p>
        </div>
        
        <p>17) Ngày tham gia tổ chức chính trị - xã hội: <span className="border-b border-dotted border-gray-400">{data.socialOrgJoinDate || '...................................................'}</span></p>

        <div className="grid grid-cols-3 gap-4">
          <p>18) Ngày nhập ngũ: <span className="border-b border-dotted border-gray-400">{data.enlistDate || '...................'}</span></p>
          <p>Ngày xuất ngũ: <span className="border-b border-dotted border-gray-400">{data.dischargeDate || '...................'}</span></p>
          <p>Quân hàm: <span className="border-b border-dotted border-gray-400">{data.highestRank || '............'}</span></p>
        </div>

        <p>19.1- Danh hiệu được phong tặng cao nhất: <span className="border-b border-dotted border-gray-400">{data.highestHonor || '...................................................'}</span></p>
        <p>19.2- Học hàm được phong (Giáo sư, Phó giáo sư): <span className="border-b border-dotted border-gray-400">{data.highestAcademicTitle || '...........................................'}</span></p>

        <p>20) Sở trường công tác: <span className="border-b border-dotted border-gray-400">{data.strongPoints}</span></p>
        
        <div className="grid grid-cols-4 gap-2 mt-4">
          <p>21) Tình trạng sức khỏe: <span className="border-b border-dotted border-gray-400">{data.healthStatus}</span></p>
          <p>Chiều cao: <span className="border-b border-dotted border-gray-400">{data.height}</span></p>
          <p>Cân nặng: <span className="border-b border-dotted border-gray-400">{data.weight}</span></p>
          <p>Nhóm máu: <span className="border-b border-dotted border-gray-400">{data.bloodType}</span></p>
        </div>

        <div className="flex gap-4">
          <p className="flex-1">22) Là thương binh hạng: <span className="border-b border-dotted border-gray-400 inline-block w-24">{data.invalidClass || '..................'}</span></p>
          <p className="flex-1">Là con gia đình chính sách: <span className="border-b border-dotted border-gray-400 inline-block w-32">{data.policyFamily || '..................'}</span></p>
        </div>

        <div className="flex gap-4">
          <p className="flex-1">23) Số CMND/CCCD: <span className="border-b border-dotted border-gray-400">{data.idNumber}</span></p>
          <p className="w-64">Ngày cấp: <span className="border-b border-dotted border-gray-400">{data.idIssueDate}</span></p>
          <p className="w-64">24) Sổ BHXH: <span className="border-b border-dotted border-gray-400">{data.socialInsuranceNumber}</span></p>
        </div>
      </div>

      <div className="page-break"></div>

      {/* PHẦN II. QUÁ TRÌNH LỊCH SỬ... */}
      <h2 className="font-bold text-[18px] uppercase mt-4 mb-4 text-center">
        II. QUÁ TRÌNH ĐÀO TẠO, BỒI DƯỠNG VỀ CHUYÊN MÔN, NGHIỆP VỤ,<br/>
        LÝ LUẬN CHÍNH TRỊ, NGOẠI NGỮ, TIN HỌC
      </h2>
      <table className="w-full border-collapse border border-black text-[15px] mb-8">
        <thead>
          <tr>
            <th className="border border-black p-2 font-normal text-center">Tên trường hoặc cơ sở<br/>đào tạo, bồi dưỡng</th>
            <th className="border border-black p-2 font-normal text-center">Chuyên ngành<br/>đào tạo, bồi dưỡng</th>
            <th className="border border-black p-2 font-normal text-center">Từ tháng, năm<br/>Đến tháng, năm</th>
            <th className="border border-black p-2 font-normal text-center">Hình thức đào tạo,<br/>bồi dưỡng</th>
            <th className="border border-black p-2 font-normal text-center">Văn bằng,<br/>chứng chỉ</th>
          </tr>
        </thead>
        <tbody>
          {data.trainingHistory.map((row, idx) => (
            <tr key={idx}>
              <td className="border border-black p-2">{row.school}</td>
              <td className="border border-black p-2">{row.major}</td>
              <td className="border border-black p-2 text-center whitespace-pre-wrap">{row.startDate} -<br/>{row.endDate}</td>
              <td className="border border-black p-2 text-center">{row.form}</td>
              <td className="border border-black p-2 text-center">{row.certificate}</td>
            </tr>
          ))}
          {Array.from({ length: Math.max(3, 5 - (data.trainingHistory.length || 0)) }).map((_, idx) => (
             <tr key={`empty-train-${idx}`}>
               <td className="border border-black p-2 text-center h-10"></td>
               <td className="border border-black p-2"></td>
               <td className="border border-black p-2"></td>
               <td className="border border-black p-2"></td>
               <td className="border border-black p-2"></td>
             </tr>
          ))}
        </tbody>
      </table>

      {/* III. TÓM TẮT QUÁ TRÌNH CÔNG TÁC (Tương ứng "Đặc điểm lịch sử bản thân" / Tóm tắt) */}
      <h2 className="font-bold text-[18px] uppercase mt-8 mb-4">III. TÓM TẮT QUÁ TRÌNH CÔNG TÁC</h2>
      <table className="w-full border-collapse border border-black text-[15px]">
        <thead>
          <tr>
            <th className="border border-black p-2 font-normal text-center w-1/4">Từ ngày tháng năm<br/>đến ngày tháng năm</th>
            <th className="border border-black p-2 font-normal text-center">Chức danh, chức vụ, đơn vị công tác (đảng, chính quyền, đoàn thể, tổ chức xã hội) kể cả thời gian được đào tạo, bồi dưỡng về chuyên môn...</th>
          </tr>
        </thead>
        <tbody>
          {data.workHistory.map((row, idx) => (
            <tr key={idx}>
              <td className="border border-black p-2 text-center whitespace-pre-wrap">{row.startDate} -<br/>{row.endDate}</td>
              <td className="border border-black p-2 whitespace-pre-wrap">{row.positionAndAgency}</td>
            </tr>
          ))}
          {Array.from({ length: Math.max(8, 10 - (data.workHistory.length || 0)) }).map((_, idx) => (
             <tr key={`empty-work-${idx}`}>
               <td className="border border-black p-2 text-center h-10"></td>
               <td className="border border-black p-2"></td>
             </tr>
          ))}
        </tbody>
      </table>

      <div className="page-break"></div>

      {/* IV. ĐẶC ĐIỂM LỊCH SỬ BẢN THÂN */}
      <h2 className="font-bold text-[18px] uppercase mt-4 mb-4">IV. ĐẶC ĐIỂM LỊCH SỬ BẢN THÂN</h2>
      <div className="space-y-4 text-[16px] leading-[1.6]">
        <p>- Khai rõ: bị bắt, bị tù (từ ngày tháng năm nào đến ngày tháng năm nào, ở đâu?), đã khai báo cho ai, những vấn đề gì? Bản thân có làm việc trong chế độ cũ (cơ quan, đơn vị nào, địa điểm, chức danh, chức vụ, thời gian làm việc...):</p>
        <p className="pl-4 min-h-[60px] whitespace-pre-wrap leading-[2] underline decoration-dotted underline-offset-4">{data.historicalNotes || 'Không\n\n'}</p>
        
        <p>- Tham gia hoặc có quan hệ với các tổ chức chính trị, kinh tế, xã hội nào ở nước ngoài (làm gì, tổ chức nào, đặt trụ sở ở đâu..?):</p>
        <p className="pl-4 min-h-[60px] whitespace-pre-wrap leading-[2] underline decoration-dotted underline-offset-4">{data.foreignRelations || 'Không\n\n'}</p>
        
        <p>- Có thân nhân (Cha, Mẹ, Vợ, Chồng, con, anh chị em ruột) ở nước ngoài (làm gì, địa chỉ...)?</p>
        <p className="pl-4 min-h-[60px] whitespace-pre-wrap leading-[2] underline decoration-dotted underline-offset-4">{data.relativesAbroad || 'Không\n\n'}</p>
      </div>

      {/* V & VI KHEN THƯỞNG, KỶ LUẬT */}
      <h2 className="font-bold text-[18px] uppercase mt-8 mb-4">V. KHEN THƯỞNG</h2>
      <table className="w-full border-collapse border border-black text-[15px] mb-8">
        <thead>
          <tr>
            <th className="border border-black p-2 font-normal text-center w-1/4">Ngày, tháng, năm</th>
            <th className="border border-black p-2 font-normal text-center">Nội dung và hình thức khen thưởng</th>
            <th className="border border-black p-2 font-normal text-center w-1/4">Cấp quyết định</th>
          </tr>
        </thead>
        <tbody>
           {data.rewards ? (
              <tr>
                 <td className="border border-black p-2 h-16"></td>
                 <td className="border border-black p-2 text-center">{data.rewards}</td>
                 <td className="border border-black p-2"></td>
              </tr>
           ) : (
             Array.from({ length: 3 }).map((_, idx) => (
                 <tr key={`empty-reward-${idx}`}>
                   <td className="border border-black p-2 h-10"></td>
                   <td className="border border-black p-2"></td>
                   <td className="border border-black p-2"></td>
                 </tr>
              ))
           )}
        </tbody>
      </table>

      <h2 className="font-bold text-[18px] uppercase mt-4 mb-4">VI. KỶ LUẬT</h2>
      <table className="w-full border-collapse border border-black text-[15px] mb-8">
        <thead>
          <tr>
            <th className="border border-black p-2 font-normal text-center w-1/4">Ngày, tháng, năm</th>
            <th className="border border-black p-2 font-normal text-center">Lý do và hình thức kỷ luật</th>
            <th className="border border-black p-2 font-normal text-center w-1/4">Cấp quyết định</th>
          </tr>
        </thead>
        <tbody>
           {data.disciplines ? (
              <tr>
                 <td className="border border-black p-2 h-16"></td>
                 <td className="border border-black p-2 text-center">{data.disciplines}</td>
                 <td className="border border-black p-2"></td>
              </tr>
           ) : (
             Array.from({ length: 3 }).map((_, idx) => (
                 <tr key={`empty-disc-${idx}`}>
                   <td className="border border-black p-2 h-10"></td>
                   <td className="border border-black p-2"></td>
                   <td className="border border-black p-2"></td>
                 </tr>
              ))
           )}
        </tbody>
      </table>

      <div className="page-break"></div>

      {/* VII. QUAN HỆ GIA ĐÌNH */}
      <h2 className="font-bold text-[18px] uppercase mt-4 mb-4">VII. QUAN HỆ GIA ĐÌNH</h2>
      
      <p className="mb-2 italic font-bold">1) Về bản thân: Cha, Mẹ, Vợ (hoặc chồng), các con và anh chị em ruột</p>
      <table className="w-full border-collapse border border-black text-[15px] mb-8">
        <thead>
          <tr>
            <th className="border border-black p-2 font-normal text-center w-24">Mối quan hệ</th>
            <th className="border border-black p-2 font-normal text-center">Họ tên, năm sinh, quê quán, nghề nghiệp, đặc điểm lịch sử... hiện đang làm gì, nơi cư trú.</th>
          </tr>
        </thead>
        <tbody>
          {data.familyHistorySelf.map((row, idx) => (
             <tr key={idx}>
               <td className="border border-black p-2 text-center font-bold">{row.relation}</td>
               <td className="border border-black p-2 whitespace-pre-wrap leading-[1.6]">
                  <span className="font-bold">{row.fullName}</span> {row.yob ? `(Sinh năm: ${row.yob})` : ''}<br/>
                  {row.details}
               </td>
             </tr>
          ))}
          {Array.from({ length: Math.max(5, 8 - (data.familyHistorySelf.length || 0)) }).map((_, idx) => (
             <tr key={`empty-fam-1-${idx}`}>
               <td className="border border-black p-2 text-center h-12"></td>
               <td className="border border-black p-2"></td>
             </tr>
          ))}
        </tbody>
      </table>

      <p className="mb-2 italic font-bold">2) Về bên Vợ hoặc Chồng: Cha, Mẹ và anh chị em ruột</p>
      <table className="w-full border-collapse border border-black text-[15px] mb-8">
        <thead>
          <tr>
            <th className="border border-black p-2 font-normal text-center w-24">Mối quan hệ</th>
            <th className="border border-black p-2 font-normal text-center">Họ tên, năm sinh, quê quán, nghề nghiệp, đặc điểm lịch sử... hiện đang làm gì, nơi cư trú.</th>
          </tr>
        </thead>
        <tbody>
          {data.familyHistorySpouse.map((row, idx) => (
             <tr key={idx}>
               <td className="border border-black p-2 text-center font-bold">{row.relation}</td>
               <td className="border border-black p-2 whitespace-pre-wrap leading-[1.6]">
                  <span className="font-bold">{row.fullName}</span> {row.yob ? `(Sinh năm: ${row.yob})` : ''}<br/>
                  {row.details}
               </td>
             </tr>
          ))}
          {Array.from({ length: Math.max(5, 8 - (data.familyHistorySpouse.length || 0)) }).map((_, idx) => (
             <tr key={`empty-fam-2-${idx}`}>
               <td className="border border-black p-2 text-center h-12"></td>
               <td className="border border-black p-2"></td>
             </tr>
          ))}
        </tbody>
      </table>

      <div className="page-break"></div>

      {/* VIII. TỰ NHẬN XÉT, ĐÁNH GIÁ */}
      <h2 className="font-bold text-[18px] uppercase mt-4 mb-4 text-center">VIII. TỰ NHẬN XÉT, ĐÁNH GIÁ</h2>
      <p className="text-center italic mb-4 text-[15px]">(Về phẩm chất chính trị, đạo đức, lối sống, ý thức kỷ luật, năng lực và sở trường công tác,....)</p>
      
      <div className="w-full min-h-[300px] border border-gray-400 p-4 mb-16 leading-[2] decoration-dotted underline underline-offset-4 text-transparent select-none">
         ................................................................................................................................................<br/>
         ................................................................................................................................................<br/>
         ................................................................................................................................................<br/>
         ................................................................................................................................................<br/>
         ................................................................................................................................................<br/>
         ................................................................................................................................................<br/>
         ................................................................................................................................................<br/>
         ................................................................................................................................................<br/>
      </div>

      <div className="flex justify-between items-start mt-8">
         <div className="w-1/2">
            <h3 className="font-bold text-center mb-6">Xác nhận của đơn vị</h3>
            <p className="mb-2 pl-4">Bản lý lịch này do viên chức:</p>
            <p className="mb-2 font-bold text-center text-lg">{data.fullName}</p>
            <p className="mb-2 pl-4">tự khai tại ..............................................................</p>
            <p className="mb-6 pl-4">Đơn vị xác nhận là đúng sự thật.</p>
            
            <p className="text-center italic mb-2">............., Ngày ........ tháng ........ năm 20.........</p>
            <p className="text-center font-bold">Thủ trưởng đơn vị sử dụng viên chức</p>
            <p className="text-center italic text-sm">(Ký tên, đóng dấu)</p>
         </div>

         <div className="w-1/2 flex flex-col items-center">
            <h3 className="font-bold text-center mb-2">Người khai</h3>
            <p className="text-center italic text-sm w-4/5 mb-6">Tôi xin cam đoan về những lời khai trong quyển lý lịch này là đúng sự thật và chịu trách nhiệm trước pháp luật về những lời khai đó.</p>
            
            <p className="text-center italic mb-2">............., Ngày ........ tháng ........ năm 20.........</p>
            <p className="text-center text-sm mb-20">(Ký tên, ghi rõ họ tên)</p>
            <p className="font-bold text-lg uppercase">{data.fullName}</p>
         </div>
      </div>
      
      <p className="text-sm italic mt-16 mt-8 pt-4 border-t border-black">
         Ghi chú: Quyển lý lịch này sau khi viên chức kê khai phải được thẩm tra, xác minh và xác nhận của đơn vị sử dụng viên chức; đồng thời phải đóng dấu giáp lai ở tất cả các trang.
      </p>
    </div>
  );
};

