# C02 checkpoint — the auxiliary exact-shift Fourier variable is a vertex gauge

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED operator-typing identity. This explains exactly why the
A02 beta-average helps a fixed coefficient vector but cannot itself improve
the physical operator norm.

Let \(\mathcal R_t\) be any family of physical records on one fixed exact
scalar level \(t\).  For
\[
q=(U_q,V_q)
\]
put
\[
A(q):=T(U_q).
\]
For a same-level record pair,
\[
\tau(q,r)
=
T(U_r)-T(U_q)
=
A(r)-A(q).
\]

Thus the exact outer pair-score shift is a genuine **vertex coboundary**.

Let \(K_0(q,r)\) be any physical edge kernel on this fixed-level record
space. It may already contain:

- original row amplitudes;
- endpoint coefficients;
- A02 centered characters;
- B09 quotient phases;
- support deletions;
- any deterministic edge labels.

Introduce the auxiliary exact-shift modulation
\[
K_\beta(q,r)
=
e(\beta\tau(q,r))K_0(q,r).
\]

Define the diagonal unitary
\[
D_\beta(q,q)=e(\beta A(q)).
\]
Then exactly
\[
\boxed{
K_\beta
=
D_\beta^*K_0D_\beta.
}
\tag{1}
\]

Therefore every singular value is independent of \(\beta\), and for every
Schatten exponent \(1\le s\le\infty\),
\[
\boxed{
\|K_\beta\|_{S_s}
=
\|K_0\|_{S_s}.
}
\tag{2}
\]

This is the operator form of the exact cancellation
\(-\tau,+\tau\) in the physical same-level coefficient.

---

## 1. Why A02 Parseval still gives a nontrivial scalar theorem

For one fixed vector \(x\), the quadratic form is
\[
Q_\beta(x)
=
\langle x,K_\beta x\rangle
=
\langle D_\beta x,K_0D_\beta x\rangle.
\tag{3}
\]

Although the operator itself is only being conjugated, the vector moves
around its diagonal-unitary orbit as \(\beta\) varies.

Hence
\[
\int|Q_\beta(x)|^2\,d\beta
\]
can be much smaller than
\[
|Q_0(x)|^2.
\]

A02's hybrid exact-shift theorem is precisely such a **fixed-vector orbit
average**. It is not an operator norm estimate.

This reconciles all of the current statements:

- exact-shift Parseval is mathematically genuine;
- the physical coefficient is \(\beta=0\);
- the operator has no spectral dependence on \(\beta\);
- an \(L^2(d\beta)\) scalar bound cannot be evaluated at zero for free.

---

## 2. No operator saving can come from beta averaging itself

Suppose one tries to prove an operator estimate by averaging \(\beta\):
\[
\int\|K_\beta\|_{S_s}^s\,d\beta.
\]

By (2),
\[
\boxed{
\int\|K_\beta\|_{S_s}^s\,d\beta
=
\|K_0\|_{S_s}^s.
}
\tag{4}
\]

So exact-shift Fourier averaging contains **zero operator-level gain**.

Any argument which seems to obtain a factor from summing exact-shift
frequencies and then applies it to an operator norm must have introduced a
non-isometric replication/projection elsewhere.

---

## 3. Correct transfer target

The beta-zero problem should therefore be reformulated as:

> upgrade the target-scale exact-shift pair energy into an operator/trace
> estimate for the physical kernel \(K_0\), using a non-coboundary physical
> phase or a structural inverse.

Once such an operator theorem is proved, there is no separate beta-zero
evaluation issue: (2) makes every \(\beta\), including zero, identical.

This is exactly what the fixed-\((z,\eta)\) natural-bucket holonomy theorem
does on its restricted physical graph: it supplies a real character-averaged
Schatten-four estimate for \(K_0\), not merely an exact-shift scalar average.

The remaining difficulty there is aggregation across the physical graph
parameters, not the exact-shift gauge.

---

## 4. Relation to the record-cycle coboundary no-go

Earlier C02 work proved that on the record graph
\[
\tau(q,r)=A(r)-A(q)
\]
has zero sum around every closed record cycle.

Equation (1) is the linear-operator version of the same fact.

Thus exact \(\tau\) is useful as:

- a deterministic degree-controlling edge label;
- an auxiliary scalar Fourier variable;
- a bookkeeping coordinate in pair energy.

It is **not** useful as:

- a nontrivial cycle holonomy;
- a new operator-frequency direction;
- a source of Schatten cancellation by itself.

The next zero-mode mechanism must be genuinely non-coboundary, such as the
centered/cofactor character or B04 voltage.

No global STATUS.md / HANDOFF.md edit is made.
