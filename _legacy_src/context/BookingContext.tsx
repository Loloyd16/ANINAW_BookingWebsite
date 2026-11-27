import React, { createContext, useContext, useMemo, useState } from 'react';
import type {
  ConfirmedOrder,
  DispatchedSlotSegment,
  EventDetails,
  SessionRoleType,
  SessionSlot,
} from '../types';
import { ADD_ONS_CATALOG, mockCreators } from '../data/mockCreators';

interface BookingContextValue {
  eventDetails: EventDetails;
  setEventDetails: React.Dispatch<React.SetStateAction<EventDetails>>;
  selectedServices: SessionSlot[];
  platformFeeRate: number;
  operationalExpenseBase: number;
  initializeSessionSlots: (roles: SessionRoleType[]) => void;
  assignCreatorToSlot: (slotId: string, creatorId: string) => void;
  toggleAddOnForSlot: (slotId: string, addOnId: string) => void;
  totals: {
    baseServicesTotal: number;
    addOnsTotal: number;
    subtotal: number;
    platformFee: number;
    operationalExpense: number;
    grandTotal: number;
  };
  confirmedOrders: ConfirmedOrder[];
  latestOrder: ConfirmedOrder | null;
  confirmAndDispatchBooking: () => ConfirmedOrder;
  acceptSegmentOrder: (referenceId: string, slotId: string) => void;
}

const defaultEventDetails: EventDetails = {
  eventType: 'Wedding',
  eventDate: '2026-12-19',
  venue: 'Shangri-La The Fort, BGC',
};

const defaultSlots: SessionSlot[] = [
  {
    id: 'slot-1',
    role: 'Main Event Photography',
    assignedCreatorId: null,
    selectedAddOnIds: [],
  },
  {
    id: 'slot-2',
    role: 'Main Event Videography',
    assignedCreatorId: null,
    selectedAddOnIds: [],
  },
];

// Pre-seeded realistic order so Creator Order View works immediately
const seededOrder: ConfirmedOrder = {
  referenceId: 'ANW-9042',
  createdAt: 'Today, 2:14 PM',
  eventDetails: {
    eventType: 'Corporate Gala',
    eventDate: '2026-12-12',
    venue: 'Grand Hyatt Manila, BGC',
  },
  segments: [
    {
      slotId: 'seed-1',
      role: 'Main Event Photography',
      creator: mockCreators[2], // Mateo Vance
      baseRate: 24000,
      addOns: [ADD_ONS_CATALOG[2]], // Rush 48h
      slotTotal: 31500,
      dispatchStatus: 'Accepted by Talent',
    },
    {
      slotId: 'seed-2',
      role: 'Main Event Videography',
      creator: mockCreators[1], // Kuro Cinema Collective
      baseRate: 32000,
      addOns: [ADD_ONS_CATALOG[4]], // Lighting & Audio rig
      slotTotal: 36800,
      dispatchStatus: 'Dispatched • Awaiting Prep',
    },
    {
      slotId: 'seed-3',
      role: 'Drone / Aerial Coverage',
      creator: mockCreators[6], // Aero Vanguard PH
      baseRate: 12500,
      addOns: [],
      slotTotal: 12500,
      dispatchStatus: 'Dispatched • Awaiting Prep',
    },
  ],
  subtotal: 80800,
  platformFee: 4848,
  operationalExpense: 2500,
  grandTotal: 88148,
};

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [eventDetails, setEventDetails] =
    useState<EventDetails>(defaultEventDetails);
  const [selectedServices, setSelectedServices] =
    useState<SessionSlot[]>(defaultSlots);
  const [confirmedOrders, setConfirmedOrders] = useState<ConfirmedOrder[]>([
    seededOrder,
  ]);
  const [latestOrder, setLatestOrder] = useState<ConfirmedOrder | null>(
    seededOrder
  );

  const platformFeeRate = 0.06; // Transparent 6% Platform Service Fee
  const operationalExpenseBase = 2500; // Transparent Logistics & Crew Dispatch Fee

  const initializeSessionSlots = (roles: SessionRoleType[]) => {
    setSelectedServices((prev) =>
      roles.map((role, idx) => {
        const existing = prev.find((s) => s.role === role);
        if (existing) return existing;
        return {
          id: `slot-${idx + 1}-${role.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
          role,
          assignedCreatorId: null,
          selectedAddOnIds: [],
        };
      })
    );
  };

  const assignCreatorToSlot = (slotId: string, creatorId: string) => {
    setSelectedServices((prev) =>
      prev.map((slot) =>
        slot.id === slotId ? { ...slot, assignedCreatorId: creatorId } : slot
      )
    );
  };

  const toggleAddOnForSlot = (slotId: string, addOnId: string) => {
    setSelectedServices((prev) =>
      prev.map((slot) => {
        if (slot.id !== slotId) return slot;
        const exists = slot.selectedAddOnIds.includes(addOnId);
        return {
          ...slot,
          selectedAddOnIds: exists
            ? slot.selectedAddOnIds.filter((id) => id !== addOnId)
            : [...slot.selectedAddOnIds, addOnId],
        };
      })
    );
  };

  const totals = useMemo(() => {
    let baseServicesTotal = 0;
    let addOnsTotal = 0;

    selectedServices.forEach((slot) => {
      if (slot.assignedCreatorId) {
        const creator = mockCreators.find(
          (c) => c.id === slot.assignedCreatorId
        );
        if (creator) {
          baseServicesTotal += creator.roleRates[slot.role] ?? 0;
        }
      }
      slot.selectedAddOnIds.forEach((addOnId) => {
        const addon = ADD_ONS_CATALOG.find((a) => a.id === addOnId);
        if (addon) {
          addOnsTotal += addon.price;
        }
      });
    });

    const subtotal = baseServicesTotal + addOnsTotal;
    const platformFee = Math.round(subtotal * platformFeeRate);
    const operationalExpense =
      selectedServices.length > 0 ? operationalExpenseBase : 0;
    const grandTotal = subtotal + platformFee + operationalExpense;

    return {
      baseServicesTotal,
      addOnsTotal,
      subtotal,
      platformFee,
      operationalExpense,
      grandTotal,
    };
  }, [selectedServices]);

  const confirmAndDispatchBooking = (): ConfirmedOrder => {
    const segments: DispatchedSlotSegment[] = selectedServices
      .map((slot) => {
        const creator = mockCreators.find(
          (c) => c.id === slot.assignedCreatorId
        );
        if (!creator) return null;
        const baseRate = creator.roleRates[slot.role] ?? 0;
        const addOns = slot.selectedAddOnIds
          .map((id) => ADD_ONS_CATALOG.find((a) => a.id === id))
          .filter((a): a is NonNullable<typeof a> => Boolean(a));
        const addOnSum = addOns.reduce((acc, item) => acc + item.price, 0);

        return {
          slotId: slot.id,
          role: slot.role,
          creator,
          baseRate,
          addOns,
          slotTotal: baseRate + addOnSum,
          dispatchStatus: 'Dispatched • Awaiting Prep' as const,
        };
      })
      .filter((seg): seg is NonNullable<typeof seg> => Boolean(seg));

    const newOrder: ConfirmedOrder = {
      referenceId: `ANW-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: 'Just now',
      eventDetails: { ...eventDetails },
      segments,
      subtotal: totals.subtotal,
      platformFee: totals.platformFee,
      operationalExpense: totals.operationalExpense,
      grandTotal: totals.grandTotal,
    };

    setConfirmedOrders((prev) => [newOrder, ...prev]);
    setLatestOrder(newOrder);
    return newOrder;
  };

  const acceptSegmentOrder = (referenceId: string, slotId: string) => {
    setConfirmedOrders((prev) =>
      prev.map((order) => {
        if (order.referenceId !== referenceId) return order;
        return {
          ...order,
          segments: order.segments.map((seg) =>
            seg.slotId === slotId
              ? { ...seg, dispatchStatus: 'Accepted by Talent' }
              : seg
          ),
        };
      })
    );
  };

  return (
    <BookingContext.Provider
      value={{
        eventDetails,
        setEventDetails,
        selectedServices,
        platformFeeRate,
        operationalExpenseBase,
        initializeSessionSlots,
        assignCreatorToSlot,
        toggleAddOnForSlot,
        totals,
        confirmedOrders,
        latestOrder,
        confirmAndDispatchBooking,
        acceptSegmentOrder,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextValue => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
};

export const formatPHP = (amount: number): string => {
  return `₱${amount.toLocaleString('en-PH')}`;
};
