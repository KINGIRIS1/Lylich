import { EmployeeData } from '../types';

export const FormHS02 = ({ data }: { data: EmployeeData }) => {
  return (
    <div className="bg-white text-black p-8 mx-auto font-serif" style={{ width: '210mm', minHeight: '297mm' }}>
      <div className="flex justify-between text-sm mb-6">
        <div>
          <p>Cơ quan quản lý viên chức: <span className="uppercase font-bold">{data.recruitAgency || '..........................'}</span></p>
          <p>Đơn vị sử dụng viên chức: <span className="uppercase font-bold">{data.currentPosition || '..........................'}</span></p>
        </div>
        <div className="text-right">
          <p>Số hiệu viên chức: ......</p>
        </div>
      </div>

      <div className="flex mb-6">
        <div className="w-[4cm] h-[6cm] border border-black flex items-center justify-center mr-6 shrink-0">
          <span className="text-sm text-center">Ảnh màu<br/>(4 x 6 cm)</span>
        </div>
        <div className="flex-1 text-center pt-8">
          <h1 className="text-2xl font-bold mb-8">SƠ YẾU LÝ LỊCH VIÊN CHỨC</h1>
        </div>
      </div>

      <div className="space-y-3 mt-4 text-[15px] leading-relaxed">
        <div className="grid grid-cols-2 gap-4">
          <p>1) Họ và tên khai sinh (viết chữ in hoa): <span className="font-bold uppercase">{data.fullName}</span></p>
          <p>2) Tên gọi khác: {data.otherName}</p>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <p className="col-span-2">3) Sinh ngày: {data.dob}</p>
          <p>Giới tính (nam, nữ): {data.gender}</p>
        </div>

        <p>4) Nơi sinh: {data.birthPlace}</p>
        <p>5) Quê quán: {data.hometown}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <p>6) Dân tộc: {data.ethnicity}</p>
          <p>7) Tôn giáo: {data.religion}</p>
        </div>

        <p>8) Nơi đăng ký hộ khẩu thường trú: {data.permanentAddress}</p>
        <p>9) Nơi ở hiện nay: {data.currentAddress}</p>
        <p>10) Nghề nghiệp khi được tuyển dụng: {data.initialOccupation}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <p>11) Ngày tuyển dụng: {data.recruitDate}</p>
          <p>Cơ quan, đơn vị tuyển dụng: {data.recruitAgency}</p>
        </div>

        <p>12.1- Chức danh (chức vụ) công tác hiện tại: {data.currentPosition}</p>
        <p>12.2- Chức danh (chức vụ) kiêm nhiệm: {data.concurrentPosition}</p>
        <p>13) Công việc chính được giao: {data.mainJob}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <p>14) Chức danh nghề nghiệp viên chức: {data.jobTitle}</p>
          <p>Mã số: {data.jobCode}</p>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <p>Bậc lương: {data.salaryLevel}</p>
          <p>Hệ số: {data.salaryCoefficient}</p>
          <p>Ngày hưởng: {data.salaryDate}</p>
          <p>Phụ cấp chức danh: {data.salaryPosAllowance}</p>
          <p>Phụ cấp khác: {data.salaryOtherAllowance}</p>
        </div>

        <p>15.1- Trình độ giáo dục phổ thông (đã tốt nghiệp lớp mấy/thuộc hệ nào): {data.generalEducation}</p>
        <p>15.2- Trình độ chuyên môn cao nhất: {data.highestEducation}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <p>15.3- Lý luận chính trị: {data.politicalTheory}</p>
          <p>15.4- Quản lý nhà nước: {data.stateManagement}</p>
        </div>

        <p>15.5- Trình độ nghiệp vụ theo chuyên ngành: {data.specializedTraining}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <p>15.6- Ngoại ngữ: {data.foreignLanguage}</p>
          <p>15.7- Tin học: {data.computerSkill}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <p>16) Ngày vào Đảng Cộng sản Việt Nam: {data.partyJoinDate}</p>
          <p>Ngày chính thức: {data.partyOfficialDate}</p>
        </div>

        <p>17) Ngày tham gia tổ chức chính trị - xã hội: {data.socialOrgJoinDate}</p>
        
        <div className="grid grid-cols-3 gap-4">
          <p>18) Ngày nhập ngũ: {data.enlistDate}</p>
          <p>Ngày xuất ngũ: {data.dischargeDate}</p>
          <p>Quân hàm cao nhất: {data.highestRank}</p>
        </div>

        <p>19.1- Danh hiệu được phong tặng cao nhất: {data.highestHonor}</p>
        <p>19.2- Học hàm được phong (Giáo sư, Phó giáo sư): {data.highestAcademicTitle}</p>
        <p>20) Sở trường công tác: {data.strongPoints}</p>
        <p>21) Khen thưởng: {data.rewards}</p>
        <p>22) Kỷ luật: {data.disciplines}</p>
        
        <div className="grid grid-cols-4 gap-2">
          <p>23) Sức khoẻ: {data.healthStatus}</p>
          <p>Chiều cao: {data.height}</p>
          <p>Cân nặng: {data.weight}</p>
          <p>Nhóm máu: {data.bloodType}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <p>24) Là thương binh hạng: {data.invalidClass}</p>
          <p>Là con gia đình chính sách: {data.policyFamily}</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <p>25) Số chứng minh nhân dân: {data.idNumber}</p>
          <p>Ngày cấp: {data.idIssueDate}</p>
          <p>26) Sổ BHXH: {data.socialInsuranceNumber}</p>
        </div>

        <div className="mt-6">
          <h3 className="font-bold mb-2 uppercase">27. Đào tạo, bồi dưỡng về chuyên môn, nghiệp vụ, lý luận chính trị, ngoại ngữ, tin học</h3>
          <table className="w-full border-collapse border border-black text-sm">
            <thead>
              <tr>
                <th className="border border-black p-2 font-normal">Tên trường</th>
                <th className="border border-black p-2 font-normal">Chuyên ngành đào tạo</th>
                <th className="border border-black p-2 font-normal">Thời gian</th>
                <th className="border border-black p-2 font-normal">Hình thức đào tạo</th>
                <th className="border border-black p-2 font-normal">Văn bằng, chứng chỉ</th>
              </tr>
            </thead>
            <tbody>
              {data.trainingHistory.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-black p-2">{row.school}</td>
                  <td className="border border-black p-2">{row.major}</td>
                  <td className="border border-black p-2 text-center">{row.startDate} - {row.endDate}</td>
                  <td className="border border-black p-2 text-center">{row.form}</td>
                  <td className="border border-black p-2">{row.certificate}</td>
                </tr>
              ))}
              {data.trainingHistory.length === 0 && (
                <tr><td colSpan={5} className="border border-black p-2 text-center min-h-[2rem]">&nbsp;</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h3 className="font-bold mb-2 uppercase">28. Tóm tắt quá trình công tác</h3>
          <table className="w-full border-collapse border border-black text-sm">
            <thead>
              <tr>
                <th className="border border-black p-2 font-normal w-1/4">Từ tháng/năm đến tháng/năm</th>
                <th className="border border-black p-2 font-normal">Chức danh, chức vụ, đơn vị công tác...</th>
              </tr>
            </thead>
            <tbody>
              {data.workHistory.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-black p-2 text-center whitespace-pre-wrap">{row.startDate} - {row.endDate}</td>
                  <td className="border border-black p-2 whitespace-pre-wrap">{row.positionAndAgency}</td>
                </tr>
              ))}
              {data.workHistory.length === 0 && (
                <tr><td colSpan={2} className="border border-black p-2 text-center min-h-[2rem]">&nbsp;</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h3 className="font-bold mb-2 uppercase">29. Đặc điểm lịch sử bản thân</h3>
          <p>- Khai rõ bị bắt, bị tù...: <br/>{data.historicalNotes}</p>
          <p>- Tham gia tổ chức nước ngoài...: <br/>{data.foreignRelations}</p>
          <p>- Có thân nhân ở nước ngoài...: <br/>{data.relativesAbroad}</p>
        </div>

        <div className="mt-6">
          <h3 className="font-bold mb-2 uppercase">30. Quan hệ gia đình</h3>
          <p className="mb-2 italic">a) Về bản thân: Cha, Mẹ, Vợ (hoặc chồng), các con, anh chị em ruột</p>
          <table className="w-full border-collapse border border-black text-sm mb-4">
            <thead>
              <tr>
                <th className="border border-black p-2 font-normal w-24">Mối quan hệ</th>
                <th className="border border-black p-2 font-normal">Họ và tên</th>
                <th className="border border-black p-2 font-normal w-24">Năm sinh</th>
                <th className="border border-black p-2 font-normal">Quê quán, nghề nghiệp, chức danh...</th>
              </tr>
            </thead>
            <tbody>
              {data.familyHistorySelf.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-black p-2 text-center">{row.relation}</td>
                  <td className="border border-black p-2">{row.fullName}</td>
                  <td className="border border-black p-2 text-center">{row.yob}</td>
                  <td className="border border-black p-2 whitespace-pre-wrap">{row.details}</td>
                </tr>
              ))}
              {data.familyHistorySelf.length === 0 && (
                <tr><td colSpan={4} className="border border-black p-2 text-center min-h-[2rem]">&nbsp;</td></tr>
              )}
            </tbody>
          </table>

          <p className="mb-2 italic">b) Về bên vợ (hoặc chồng): Cha, Mẹ, anh chị em ruột</p>
          <table className="w-full border-collapse border border-black text-sm">
            <thead>
              <tr>
                <th className="border border-black p-2 font-normal w-24">Mối quan hệ</th>
                <th className="border border-black p-2 font-normal">Họ và tên</th>
                <th className="border border-black p-2 font-normal w-24">Năm sinh</th>
                <th className="border border-black p-2 font-normal">Quê quán, nghề nghiệp, chức danh...</th>
              </tr>
            </thead>
            <tbody>
              {data.familyHistorySpouse.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-black p-2 text-center">{row.relation}</td>
                  <td className="border border-black p-2">{row.fullName}</td>
                  <td className="border border-black p-2 text-center">{row.yob}</td>
                  <td className="border border-black p-2 whitespace-pre-wrap">{row.details}</td>
                </tr>
              ))}
              {data.familyHistorySpouse.length === 0 && (
                <tr><td colSpan={4} className="border border-black p-2 text-center min-h-[2rem]">&nbsp;</td></tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="mt-8 flex justify-between">
           <div className="w-1/2">
             <p className="font-bold">Nhận xét, đánh giá của cơ quan</p>
             <p className="mt-20">.............................................</p>
           </div>
           <div className="w-1/2 text-right pr-8">
              <p>Ngày .... tháng .... năm 20....</p>
              <p className="font-bold">Người khai</p>
              <p className="text-sm">(Ký, ghi rõ họ tên)</p>
              <p className="mt-20 font-bold uppercase">{data.fullName}</p>
           </div>
        </div>
      </div>
    </div>
  );
};
