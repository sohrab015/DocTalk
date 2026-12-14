const APPOINTMENTS_KEY = 'doctalk-appointments';

export const getAppointments = () => {
    try {
        const saved = localStorage.getItem(APPOINTMENTS_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
};

export const addAppointment = (doctorId) => {
    const appointments = getAppointments();
    const normalizedId = String(doctorId);

    if (appointments.some(item => String(item.id) === normalizedId)) {
        return { added: false, appointments };
    }

    const nextAppointments = [
        ...appointments,
        { id: normalizedId, bookedAt: new Date().toISOString() }
    ];
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(nextAppointments));
    return { added: true, appointments: nextAppointments };
};

export const removeAppointment = (doctorId) => {
    const appointments = getAppointments().filter(
        item => String(item.id) !== String(doctorId)
    );
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
    return appointments;
};
