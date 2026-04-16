import { GoogleGenAI, Type, Schema } from '@google/genai';
import { EmployeeData } from '../types';

// Safely get the API key
export const getActiveApiKey = () => {
    // Check localStorage first
    if (typeof window !== 'undefined') {
        const localKey = localStorage.getItem('gemini_api_key');
        if (localKey) return localKey;
    }
    // Fallback to environment 
    if (typeof process !== 'undefined' && process.env && process.env.GEMINI_API_KEY) {
        return process.env.GEMINI_API_KEY;
    }
    // @ts-ignore
    return import.meta.env?.VITE_GEMINI_API_KEY || '';
};

export async function checkApiKey(apiKey: string): Promise<boolean> {
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'reply "ok" in plain text',
    });
    return !!response.text;
  } catch (error) {
    console.error("API validation check failed", error);
    return false;
  }
}

const schema: Schema = {
  type: Type.OBJECT,
  properties: {
    fullName: { type: Type.STRING, description: "Họ và tên khai sinh" },
    otherName: { type: Type.STRING, description: "Tên gọi khác" },
    dob: { type: Type.STRING, description: "Ngày sinh (dd/mm/yyyy)" },
    gender: { type: Type.STRING, description: "Giới tính (nam/nữ)" },
    birthPlace: { type: Type.STRING, description: "Nơi sinh" },
    hometown: { type: Type.STRING, description: "Quê quán" },
    ethnicity: { type: Type.STRING, description: "Dân tộc" },
    religion: { type: Type.STRING, description: "Tôn giáo" },
    permanentAddress: { type: Type.STRING, description: "Nơi đăng ký hộ khẩu thường trú" },
    currentAddress: { type: Type.STRING, description: "Nơi ở hiện nay" },
    initialOccupation: { type: Type.STRING, description: "Nghề nghiệp khi được tuyển dụng" },
    recruitDate: { type: Type.STRING, description: "Ngày tuyển dụng" },
    recruitAgency: { type: Type.STRING, description: "Cơ quan, đơn vị tuyển dụng" },
    currentPosition: { type: Type.STRING, description: "Chức danh (chức vụ) công tác hiện tại" },
    concurrentPosition: { type: Type.STRING, description: "Chức danh (chức vụ) kiêm nhiệm" },
    mainJob: { type: Type.STRING, description: "Công việc chính được giao" },
    jobTitle: { type: Type.STRING, description: "Chức danh nghề nghiệp viên chức" },
    jobCode: { type: Type.STRING, description: "Mã số chức danh" },
    salaryLevel: { type: Type.STRING, description: "Bậc lương" },
    salaryCoefficient: { type: Type.STRING, description: "Hệ số lương" },
    salaryDate: { type: Type.STRING, description: "Ngày hưởng lương" },
    salaryPosAllowance: { type: Type.STRING, description: "Phụ cấp chức danh" },
    salaryOtherAllowance: { type: Type.STRING, description: "Phụ cấp khác" },
    generalEducation: { type: Type.STRING, description: "Trình độ giáo dục phổ thông" },
    highestEducation: { type: Type.STRING, description: "Trình độ chuyên môn cao nhất" },
    politicalTheory: { type: Type.STRING, description: "Lý luận chính trị" },
    stateManagement: { type: Type.STRING, description: "Quản lý nhà nước" },
    specializedTraining: { type: Type.STRING, description: "Trình độ nghiệp vụ theo chuyên ngành" },
    foreignLanguage: { type: Type.STRING, description: "Ngoại ngữ (tên + trình độ)" },
    computerSkill: { type: Type.STRING, description: "Tin học (trình độ)" },
    partyJoinDate: { type: Type.STRING, description: "Ngày vào Đảng" },
    partyOfficialDate: { type: Type.STRING, description: "Ngày chính thức vào Đảng" },
    socialOrgJoinDate: { type: Type.STRING, description: "Ngày tham gia tổ chức chính trị - xã hội" },
    enlistDate: { type: Type.STRING, description: "Ngày nhập ngũ" },
    dischargeDate: { type: Type.STRING, description: "Ngày xuất ngũ" },
    highestRank: { type: Type.STRING, description: "Quân hàm cao nhất" },
    highestHonor: { type: Type.STRING, description: "Danh hiệu được phong tặng" },
    highestAcademicTitle: { type: Type.STRING, description: "Học hàm được phong" },
    strongPoints: { type: Type.STRING, description: "Sở trường công tác" },
    rewards: { type: Type.STRING, description: "Khen thưởng" },
    disciplines: { type: Type.STRING, description: "Kỷ luật" },
    healthStatus: { type: Type.STRING, description: "Tình trạng sức khỏe" },
    height: { type: Type.STRING, description: "Chiều cao" },
    weight: { type: Type.STRING, description: "Cân nặng" },
    bloodType: { type: Type.STRING, description: "Nhóm máu" },
    invalidClass: { type: Type.STRING, description: "Thương binh hạng" },
    policyFamily: { type: Type.STRING, description: "Con gia đình chính sách" },
    idNumber: { type: Type.STRING, description: "Số CMND/CCCD" },
    idIssueDate: { type: Type.STRING, description: "Ngày cấp CMND/CCCD" },
    socialInsuranceNumber: { type: Type.STRING, description: "Số sổ BHXH" },
    historicalNotes: { type: Type.STRING, description: "Khai rõ bị bắt, tù, làm việc độ cũ..." },
    foreignRelations: { type: Type.STRING, description: "Quan hệ tổ chức nước ngoài" },
    relativesAbroad: { type: Type.STRING, description: "Thân nhân ở nước ngoài" },
    trainingHistory: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          school: { type: Type.STRING },
          major: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          form: { type: Type.STRING },
          certificate: { type: Type.STRING }
        }
      }
    },
    workHistory: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          positionAndAgency: { type: Type.STRING }
        }
      }
    },
    familyHistorySelf: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          relation: { type: Type.STRING },
          fullName: { type: Type.STRING },
          yob: { type: Type.STRING },
          details: { type: Type.STRING }
        }
      }
    },
    familyHistorySpouse: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          relation: { type: Type.STRING },
          fullName: { type: Type.STRING },
          yob: { type: Type.STRING },
          details: { type: Type.STRING }
        }
      }
    },
    salaryHistory: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          monthYear: { type: Type.STRING },
          code: { type: Type.STRING },
          level: { type: Type.STRING },
          coefficient: { type: Type.STRING }
        }
      }
    }
  }
};

export async function extractCVData(text: string): Promise<Partial<EmployeeData>> {
  const apiKey = getActiveApiKey();
  if (!apiKey) {
    throw new Error("Lỗi: Không tìm thấy API Key. Vui lòng mở Cài đặt (⚙️ góc phải trên) để thêm khóa API.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Trích xuất tất cả thông tin từ đoạn văn bản Sơ yếu lý lịch này sang định dạng JSON được cung cấp. Phân tách rõ ràng các quá trình công tác, đào tạo và quan hệ gia đình (bên bản thân và bên vợ/chồng).\n\nNội dung văn bản:\n${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    if (response.text) {
        return JSON.parse(response.text);
    }
    return {};
  } catch (error) {
    console.error("Gemini Extraction Error:", error);
    throw new Error("Failed to extract data. Please try again or check API key.");
  }
}
