
'use client';

import React, { useState, useCallback, useEffect, useMemo } from "react";
import { Form, Input, Modal, Select } from "antd";

import { Collaborator } from "@/type/user/collaborator/collaborator";
import { FormValues } from "../type/form-value";
import { Group } from "@/type/user/collaborator/group";

import { useGetMemberToAdd } from "../hooks/use-get-member-to-add";
import { useAreasFilterWithCache } from "@/hooks/useAreasFilter";
import { useServiceCategoryFilter } from "@/hooks/useServiceTypeFilter";
import { useAddGroup } from "../hooks/use-add-group";
import { useGroupCollaboratorContext } from "../provider/collaborator-group-provider";

interface AddGroupModalProps {
    mode?: 'create' | 'edit';
}

// Constants
const FORM_RESET_DELAY = 100;
const MIN_NAME_LENGTH = 2;

// Utility functions
const normalizeVietnamese = (str: string): string => {
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase();
};

// Helper function to safely extract ID
const extractId = (item: string | { _id?: string; id?: string } | null | undefined): string | undefined => {
    if (typeof item === 'string') return item;
    return item?._id || item?.id;
};

// Helper function to safely extract IDs from array
const extractIds = (items: Array<string | { _id?: string; id?: string }> | null | undefined): string[] => {
    if (!Array.isArray(items)) return [];
    return items.map(extractId).filter((id): id is string => Boolean(id));
};

// Form data transformer
const transformGroupToFormValues = (group: Group): FormValues => ({
    name: group.name || '',
    serviceCategory: extractIds(group.serviceCategory || []),
    areas: extractIds(group.areas || []),
    leaderId: extractId(group.leaderId) || '',
    memberIds: extractIds(group.memberIds || []),
    description: group.description || '',
});


export default function AddGroupModal({ mode = 'create' }: AddGroupModalProps) {
    // Context and hooks
    const { openCreateGroupModal, setOpenCreateGroupModal, editingGroup } = useGroupCollaboratorContext();
    const [form] = Form.useForm<FormValues>();

    // State management
    const [formState, setFormState] = useState({
        serviceFilter: "",
        areaFilter: "",
        selectedServices: [] as string[],
        selectedAreas: [] as string[],
        selectedLeader: undefined as string | undefined,
        selectedMembers: [] as string[],
    });

    const [memberList, setMemberList] = useState<Collaborator[]>([]);


    // State update utilities
    const updateFormState = useCallback((updates: Partial<typeof formState>) => {
        setFormState(prev => ({ ...prev, ...updates }));
    }, []);

    const resetFormState = useCallback(() => {
        setFormState({
            serviceFilter: "",
            areaFilter: "",
            selectedServices: [],
            selectedAreas: [],
            selectedLeader: undefined,
            selectedMembers: [],
        });
    }, []);

    // Form initialization effect
    useEffect(() => {
        if (!openCreateGroupModal) return;

        if (editingGroup && mode === 'edit') {
            const formValues = transformGroupToFormValues(editingGroup);

            // Update form state
            updateFormState({
                selectedServices: formValues.serviceCategory,
                selectedAreas: formValues.areas,
                selectedLeader: formValues.leaderId,
                selectedMembers: formValues.memberIds,
            });

            // Set form values with delay to ensure form is rendered
            setTimeout(() => {
                form.setFieldsValue(formValues);
                form.validateFields().catch(() => { });
            }, FORM_RESET_DELAY);
        } else if (mode === 'create') {
            // Reset for create mode
            form.resetFields();
            resetFormState();
        }
    }, [editingGroup, openCreateGroupModal, mode, form, updateFormState, resetFormState]);

    // Data hooks
    const { areas, loading: areasFilterLoading } = useAreasFilterWithCache();
    const { serviceCategories, loading: serviceCategoriesLoading } = useServiceCategoryFilter();
    const { loading: memberLoading } = useGetMemberToAdd({
        selectedServices: formState.selectedServices,
        selectedAreas: formState.selectedAreas,
        groupId: '',
        setCollaborators: setMemberList
    });

    // Computed values
    const canSelectCollaborators = formState.selectedAreas.length > 0 && formState.selectedServices.length > 0;
    const modalTitle = mode === 'edit' ? 'Cập nhật nhóm' : 'Tạo nhóm mới';

    // Filter available members and leaders
    const availableMembers = useMemo(() =>
        memberList.filter(collaborator => collaborator._id !== formState.selectedLeader),
        [memberList, formState.selectedLeader]
    );

    const availableLeaders = useMemo(() =>
        memberList.filter(collaborator => !formState.selectedMembers.includes(collaborator._id)),
        [memberList, formState.selectedMembers]
    );

    // Filtered options for selects
    const filteredServices = useMemo(() =>
        serviceCategories.filter(service => {
            const normalizedServiceName = normalizeVietnamese(service.name);
            return normalizedServiceName.includes(normalizeVietnamese(formState.serviceFilter));
        }),
        [serviceCategories, formState.serviceFilter]
    );

    // Event handlers
    const handleOk = useCallback(() => {
        form.submit();
    }, [form]);

    const handleCancel = useCallback(() => {
        setOpenCreateGroupModal(false);
        form.resetFields();
        resetFormState();
    }, [setOpenCreateGroupModal, form, resetFormState]);

    const { handleCreateOrEditFinish, loading: submitting } = useAddGroup(mode, handleCancel, editingGroup);

    // Reset collaborator selections when service/area changes
    const resetCollaboratorSelections = useCallback(() => {
        updateFormState({
            selectedLeader: undefined,
            selectedMembers: [],
        });
        form.resetFields(['leaderId', 'memberIds']);
    }, [form, updateFormState]);

    // Form field handlers
    const handleServiceChange = useCallback((values: string[]) => {
        updateFormState({ selectedServices: values });
        resetCollaboratorSelections();
    }, [updateFormState, resetCollaboratorSelections]);

    const handleAreaChange = useCallback((values: string[]) => {
        updateFormState({ selectedAreas: values });
        resetCollaboratorSelections();
    }, [updateFormState, resetCollaboratorSelections]);

    const handleLeaderChange = useCallback((value: string) => {
        // Remove leader from members if they were selected
        const newMembers = formState.selectedMembers.filter(memberId => memberId !== value);
        const shouldUpdateForm = newMembers.length !== formState.selectedMembers.length;

        updateFormState({
            selectedLeader: value,
            selectedMembers: newMembers,
        });

        if (shouldUpdateForm) {
            form.setFieldValue('memberIds', newMembers);
        }
    }, [form, formState.selectedMembers, updateFormState]);

    const handleMembersChange = useCallback((values: string[]) => {
        // Remove leader from members if they try to select the leader as member
        const filteredValues = formState.selectedLeader
            ? values.filter(memberId => memberId !== formState.selectedLeader)
            : values;

        updateFormState({ selectedMembers: filteredValues });

        // Update form if values were filtered
        if (filteredValues.length !== values.length) {
            form.setFieldValue('memberIds', filteredValues);
        }
    }, [formState.selectedLeader, form, updateFormState]);

    // Search handlers
    const handleServiceSearch = useCallback((value: string) => {
        updateFormState({ serviceFilter: value });
    }, [updateFormState]);

    const handleAreaSearch = useCallback((value: string) => {
        updateFormState({ areaFilter: value });
    }, [updateFormState]);

    // Filter function for collaborator search
    const createCollaboratorFilter = useCallback((collaborators: Collaborator[]) =>
        (input: string, option: { value: string } | undefined) => {
            const collaborator = collaborators.find(c => c._id === option?.value);
            if (!collaborator) return false;
            const searchText = normalizeVietnamese(input);
            const name = normalizeVietnamese(collaborator.userId.fullName);
            const code = normalizeVietnamese(collaborator.code);
            return name.includes(searchText) || code.includes(searchText);
        }, []
    );

    return (
        <Modal
            title={modalTitle}
            open={openCreateGroupModal}
            onOk={handleOk}
            confirmLoading={submitting}
            onCancel={handleCancel}
            width={600}
            destroyOnHidden
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleCreateOrEditFinish}
                preserve={false}
            >
                <Form.Item
                    label="Tên nhóm"
                    name="name"
                    rules={[
                        { required: true, message: 'Vui lòng nhập tên nhóm' },
                        { min: MIN_NAME_LENGTH, message: `Tên nhóm phải có ít nhất ${MIN_NAME_LENGTH} ký tự` }
                    ]}
                >
                    <Input placeholder="Nhập tên nhóm" />
                </Form.Item>

                <Form.Item
                    label="Chọn dịch vụ"
                    name="serviceCategory"
                    rules={[{ required: true, message: 'Vui lòng chọn ít nhất một dịch vụ' }]}
                >
                    <Select
                        mode="multiple"
                        placeholder="Chọn dịch vụ"
                        allowClear
                        showSearch
                        searchValue={formState.serviceFilter}
                        onSearch={handleServiceSearch}
                        filterOption={false}
                        onChange={handleServiceChange}
                        loading={serviceCategoriesLoading}
                    >
                        {filteredServices.map(service => (
                            <Select.Option key={service._id} value={service._id}>
                                {service.name} - {service.type === 'business' ? 'DV doanh nghiệp' : 'DV cá nhân'}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Chọn khu vực"
                    name="areas"
                    rules={[{ required: true, message: 'Vui lòng chọn ít nhất một khu vực' }]}
                >
                    <Select
                        mode="multiple"
                        placeholder="Chọn khu vực"
                        allowClear
                        showSearch
                        searchValue={formState.areaFilter}
                        onSearch={handleAreaSearch}
                        filterOption={false}
                        onChange={handleAreaChange}
                        loading={areasFilterLoading}
                    >
                        {areas.map(area => (
                            <Select.Option key={area._id} value={area._id}>
                                {area.code}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Chọn nhóm trưởng"
                    name="leaderId"
                    rules={[{ required: true, message: 'Vui lòng chọn nhóm trưởng' }]}
                >
                    <Select
                        loading={memberLoading}
                        showSearch
                        placeholder="Chọn nhóm trưởng"
                        allowClear
                        onChange={handleLeaderChange}
                        disabled={!canSelectCollaborators}
                        filterOption={createCollaboratorFilter(availableLeaders)}
                    >
                        {availableLeaders.map(collaborator => (
                            <Select.Option key={collaborator._id} value={collaborator._id}>
                                {`${collaborator.userId.fullName} - ${collaborator.code}`}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Thêm thành viên"
                    name="memberIds"
                >
                    <Select
                        loading={memberLoading}
                        mode="multiple"
                        showSearch
                        placeholder="Chọn thành viên"
                        allowClear
                        onChange={handleMembersChange}
                        disabled={!canSelectCollaborators}
                        filterOption={createCollaboratorFilter(availableMembers)}
                    >
                        {availableMembers.map(collaborator => (
                            <Select.Option key={collaborator._id} value={collaborator._id}>
                                {`${collaborator.userId.fullName} - ${collaborator.code}`}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Mô tả"
                    name="description"
                >
                    <Input.TextArea
                        placeholder="Nhập mô tả"
                        autoSize={{ minRows: 3, maxRows: 6 }}
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
}