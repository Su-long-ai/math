# C01 checkpoint — prime-bank collision lemma prevents arbitrary postselection from hiding exact switching-centered dispersion

**Status: PROVED postselection-safe exact-to-modular collision transport. Scalar eighth remains OPEN.**

A persistent A01/A03 interface is the following.

At one fixed exact nonzero scalar level \(t\), the exact switching-centered
label
\[
\ell=(\tau,W)
\]
has a strong integer fibre bound, but the first-prime argument ultimately
uses
\[
(\tau\bmod p,\ W\bmod p).
\]

A prime may be selected after a positive inverse, so one cannot simply assert
that the selected prime is individually typical.

This checkpoint gives a bank-level statement that is stable under **arbitrary
positive postselection at every prime**.

Let \(\mathcal P\) be the current critical first-prime bank, with
\[
p=n^{2+o(1)}
\quad(p\in\mathcal P),
\qquad
|\mathcal P|\ge n^{2-o(1)}.
\tag{1}
\]

Let \(\Lambda\) be any finite family of distinct exact integer label pairs
\[
a=(\tau_a,W_a)
\]
of polynomial height in \(n\), and attach arbitrary nonnegative masses
\[
A_a\ge0.
\]

For each prime \(p\), reduce the exact labels modulo \(p\) and define the
modular collision energy
\[
\boxed{
E_p(A)
=
\sum_{r,s\in\mathbf F_p}
\left(
\sum_{\substack{a\in\Lambda\\
\tau_a\equiv r\ (p)\\
W_a\equiv s\ (p)}}
A_a
\right)^2.
}
\tag{2}
\]

Then
\[
\boxed{
\sum_{p\in\mathcal P}E_p(A)
\le
|\mathcal P|
\sum_{a\in\Lambda}A_a^2
+
n^{o(1)}
\left(\sum_{a\in\Lambda}A_a\right)^2.
}
\tag{3}
\]

Consequently
\[
\boxed{
\frac1{|\mathcal P|}
\sum_{p\in\mathcal P}E_p(A)
\le
\sum_aA_a^2
+
n^{-2+o(1)}
\left(\sum_aA_a\right)^2.
}
\tag{4}
\]

Most importantly, (3)--(4) remain valid if for every prime \(p\) one first
chooses an arbitrary positive subfamily of the physical configurations and
forms its modular collision energy.

Thus assigned-prime/postselected modular collapse cannot defeat the exact
dispersion on more than the explicit \(n^{-2}\) bank-average term.

---

## 1. Expand the modular collision energy

Expand (2):
\[
E_p(A)
=
\sum_{a,b\in\Lambda}
A_aA_b\,
1_{p\mid(\tau_a-\tau_b)}
1_{p\mid(W_a-W_b)}.
\tag{5}
\]

Split the exact diagonal
\[
a=b
\]
from the off-diagonal.

The diagonal contributes
\[
\sum_aA_a^2
\]
for every prime. Hence over the bank its total contribution is exactly
\[
\boxed{
|\mathcal P|\sum_aA_a^2.
}
\tag{6}
\]

---

## 2. One distinct exact cell-pair collides modulo only O(1) bank primes

Take
\[
a\ne b.
\]

Then at least one of
\[
\Delta_\tau=\tau_a-\tau_b,
\qquad
\Delta_W=W_a-W_b
\]
is a nonzero integer.

If the two exact cells collide modulo \(p\), then
\[
p\mid\Delta_\tau,
\qquad
p\mid\Delta_W.
\]

In particular \(p\) divides one fixed nonzero integer among
\[
\Delta_\tau,\Delta_W.
\]

All exact labels on the current physical carrier have polynomial height
\[
|\tau|+|W|\le n^{O_P(1)}.
\tag{7}
\]

Every bank prime has size
\[
p=n^{2+o(1)}.
\]

Therefore one nonzero polynomial-height integer has only
\[
\boxed{O_P(1)}
\tag{8}
\]
prime divisors in this bank.  Allowing the standard subpower height slack
gives \(n^{o(1)}\), which is more than sufficient.

This includes the cases
\[
\Delta_\tau=0,\quad \Delta_W\ne0
\]
and
\[
\Delta_W=0,\quad \Delta_\tau\ne0.
\]

Hence every ordered distinct cell-pair contributes to (5) for at most
\[
n^{o(1)}
\]
primes.

---

## 3. Sum over the bank

Summing (5) over \(p\in\mathcal P\), use (6) on the diagonal and (8) on the
off-diagonal:
\[
\begin{aligned}
\sum_{p\in\mathcal P}E_p(A)
&\le
|\mathcal P|\sum_aA_a^2
+
n^{o(1)}
\sum_{a\ne b}A_aA_b\\
&\le
|\mathcal P|\sum_aA_a^2
+
n^{o(1)}
\left(\sum_aA_a\right)^2.
\end{aligned}
\]

This is (3).

Divide by (1) to obtain (4).

No probabilistic independence of primes is used.

---

## 4. Arbitrary positive postselection is harmless

For every prime \(p\), let
\[
0\le A_{p,a}\le A_a
\]
be an arbitrary prime-dependent selected mass.

Define
\[
E_p^{\rm sel}
=
\sum_{r,s}
\left(
\sum_{a\equiv(r,s)\ (p)}
A_{p,a}
\right)^2.
\]

Because all masses are nonnegative,
\[
\boxed{
E_p^{\rm sel}\le E_p(A)
}
\tag{9}
\]
pointwise in \(p\).

Therefore
\[
\boxed{
\sum_pE_p^{\rm sel}
\le
|\mathcal P|\sum_aA_a^2
+
n^{o(1)}
\left(\sum_aA_a\right)^2.
}
\tag{10}
\]

This is the key assigned-prime feature: the selected family may depend
arbitrarily on \(p\).

There is no need to show that the selected prime itself belongs to a
pre-existing typical subset.

---

## 5. Apply to one exact scalar level

At one fixed exact nonzero level \(t\), let
\[
N_t(\tau,W)
\]
be the full positive mass/count in exact switching-centered cell
\((\tau,W)\), after the already-paid zero branches are removed.

The existing exact joint-fibre theorem gives, for the unweighted physical
count,
\[
\max_{\tau,W}N_t(\tau,W)
\le
n^{1+o(1)}.
\tag{11}
\]

The total ordered-pair count is at most
\[
\sum_{\tau,W}N_t(\tau,W)
\le
m_t^2,
\tag{12}
\]
where \(m_t\) is the exact-level record count.

Therefore
\[
\sum_{\tau,W}N_t(\tau,W)^2
\le
n^{1+o(1)}m_t^2.
\tag{13}
\]

Insert
\[
A_{(\tau,W)}=N_t(\tau,W)
\]
into (4):
\[
\boxed{
\frac1{|\mathcal P|}
\sum_{p\in\mathcal P}
E_{t,p}^{\rm mod}
\le
n^{1+o(1)}m_t^2
+
n^{-2+o(1)}m_t^4.
}
\tag{14}
\]

Here
\[
E_{t,p}^{\rm mod}
\]
is the full modular collision energy of
\[
(\tau\bmod p,\ W\bmod p)
\]
on that exact level.

The same upper bounds every prime-selected positive subfamily.

---

## 6. Interpretation by effective modular support

If
\[
m_t=n^{1+\delta/2+o(1)}
\]
at the trimmed heavy threshold, (14) gives
\[
E_{t,p}^{\rm mod}
\]
on bank average at scale at most
\[
n^{3+\delta+o(1)}
\]
(the first term dominates for the usual small fixed \(\delta\)).

Since the ordered-pair mass is
\[
m_t^2=n^{2+\delta+o(1)},
\]
the corresponding effective modular support remains
\[
\boxed{
\frac{m_t^4}{E_{t,p}^{\rm mod}}
\ge
n^{1+\delta-o(1)}
}
\tag{15}
\]
on the positive bank-average scale.

This matches the exact switching-centered support exponent rather than
collapsing it to a subpower menu.

At larger \(m_t\), the second term in (14) becomes the natural finite-field
ceiling and still forces broad modular support.

---

## 7. Weighted version with original reciprocal-row masses

The bank argument (3) is purely a statement about nonnegative exact-cell
masses.

Therefore let
\[
A_{\tau,W}
=
\sum_{e\in\mathcal C_t(\tau,W)}
\omega_e
\]
for any genuine positive physical pair weight \(\omega_e\), including the
original reciprocal-row factors.

Then (3)--(4) hold verbatim.

If one needs an exact-cell \(L^2\) bound, (11) and Cauchy give
\[
A_{\tau,W}^2
\le
n^{1+o(1)}
\sum_{e\in\mathcal C_t(\tau,W)}\omega_e^2.
\]

Hence
\[
\boxed{
\sum_{\tau,W}A_{\tau,W}^2
\le
n^{1+o(1)}
\sum_{e\in\mathcal C_t}\omega_e^2.
}
\tag{16}
\]

Combining (4) and (16) yields a postselection-safe weighted modular collision
bound without replacing any original row denominator.

Complex phases may be handled by taking the positive absolute majorant
before this step; no signed saving is claimed here.

---

## 8. What this closes and what remains

**Closed here:** the feared mechanism

> “many distinct exact \((\tau,W)\) cells all collapse onto a few modular
> cells at the prime selected by the inverse”

cannot occur across a power-size critical prime bank except through the
explicit \(n^{-2}\) finite-bank average term.

This remains true under arbitrary prime-dependent positive postselection.

**Still open:** converting the bank-summed modular collision control into the
exact scalar prime-marked ledger when the inverse weights different primes
unequally.

The next step is now quantitative rather than structural:

1. insert (10) with the actual prime-marked masses;
2. use the existing bounded first-prime ownership of one physical
   configuration;
3. compare the resulting weighted bank sum with the scalar excess lower
   bound.

No new modular fibre theorem is needed.

No global STATUS/HANDOFF edit is made.
