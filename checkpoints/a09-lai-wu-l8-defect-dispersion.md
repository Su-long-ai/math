# A09 checkpoint — Lai--Wu gives a fixed-power new defect-dispersion margin

**Status: PROVED external-theorem adaptation.**

Lai--Wu, arXiv:2611.32210v1 (24 Nov 2026), Theorem 1.1 proves
[
I_8(b)
ll_arepsilon
N^{1/2-1/47500+arepsilon}
left(sum|b_n|^2ight)^4.
]

For any fixed integral cubic
[
P(X)=aX^3+bX^2+cX+d
]
put (m=3aX+b).  The exact identity
[
27a^2P(X)
=
m^3+3(3ac-b^2)m+C_P
]
shows that simultaneous equality of the linear and (P)-sums is exactly simultaneous equality of the (m)- and (m^3)-sums.  Zero-filling the fixed-step progression therefore transfers Lai--Wu without exponent loss.

Consequently every marked four-root family satisfies
[
sum_{t,h}m_{t,h}^2
ll_{P,arepsilon}
M^{1/2-1/47500+arepsilon}n^4.
]
At (Masymp n^2),
[
oxed{
sum_{t,h}m_{t,h}^2
ll
n^{5-1/23750+o(1)}.
}
]

Writing (ho=1/23750), the fixed-ratio heavy branch now has, after harmless trimming,
[
{mathsf H}(t)
ge
n^{delta/2+ho-o(1)}
]
on every retained heavy level, and globally
[
#{(t,h):m_{t,h}>0}
ge
n^{3+ho-o(1)}.
]

This is a fixed-power strengthening that survives as (delta	o0).

It does not yet directly bound A01's normalized (sum_{p,t}W_p(t)^2), because the reciprocal row weights (1/N_g) do not factor into one coefficient sequence.  The next task is to localize Lai--Wu's hereditary short-chord difference-set step after the first-prime projection.
