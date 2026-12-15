# Smooth energy: a fixed power saved, target remains open

2026-12-15 UTC · `L-goldbach-polylog-friable-dyadic-additive-energy`

**PROVED (unconditional analytic partial bound).**
[Detailed proof](../notes/polylog-friable-energy-bourgain-fixed-power.md):
$E^+(\mathcal S(X;(\log X)^{3/2}))\ll X^{1-\eta}$ for some
fixed $\eta>0$. Three independent checks audited the original
Bourgain theorem, the weighted layer passage, and the native
marker/conductor ledger.

**OPEN (official acceptance target).**
No proof yet of $E^+(F_X)\ll X^{3/4-\delta}$ for a fixed
$0<\delta<1/12$. The partial proof does not supply $1/4$ of
saving. Do not conflate a fixed gain with the requested gain,
or finite arithmetic regression with asymptotic verification.
No submission or claim has been made.

[General fixed-cutoff and higher-moment extensions](../notes/polylog-friable-energy-general-cutoff.md) are proved by the same method. The [true inverse-fibre lemma and signed half-height receiver](../notes/polylog-friable-energy-inverse-receiver.md) isolate the next arithmetic gap; the inverse-fibre lemma is proved, the signed estimate is not.

Read the [first primitive reduction](polylog-friable-energy-primitive-envelope.md)
to recover the fixed-coefficient disjoint-palette receiver.
A [positive off-zero receiver](../notes/polylog-friable-energy-offzero-receiver.md) would give $X^{71/96+o(1)}$ on two genuine cross-modulus dispersion estimates at $q=X^{9/16+o(1)}$. Both estimates remain open. A precise abstract CRT countermodel defeats local geometry alone.

Current next test: the signed third Fourier product on the
**same actual smooth marker** at $q=X^{\theta+o(1)}$,
$\theta>3/8$. Even the principal random-residue scale buys the
target only above that scale. A generic arbitrary-modulus
product-fibre hypothesis, or multiplying savings after
conditioning on an independent artificial modulus, is not
sufficient evidence. Compare its exact principal and
nonprincipal ledgers and look for same-marker phase cancellation
or a stronger global count.

The amended exact [C++ regression](../experiments/polylog_friable_energy.cpp)
keeps positive representation weights and checks the
prime-power Ramanujan formula against Möbius conductor extraction
and the original fourth-root divisor marks. The pinned [research CI replay](https://github.com/Su-long-ai/math/actions/runs/49484499684/job/152335791402) passed 930 finite cases; it is not a proof of the new bound.
