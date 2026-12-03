# C01 checkpoint — joint Parseval at pair-\(\ell^2\) scale does not yet feed the two-port wedge

**Status: PROVED sharp normalization / amplification no-go. Scalar eighth remains OPEN.**

The synchronized heavy-strip route now has two correct ingredients:

1. joint \((\gamma,\chi,\xi_H)\) Parseval gives a genuine nonprincipal mode
   at the **pair-atom \(\ell^2\) scale**
   \[
   |S_{\gamma,\xi,\chi}|^2\gtrsim Q;
   \]
2. the character/voltage-retained two-port operator has strong physical
   four-word upper bounds, now sharpened by symmetric completion.

These two facts are not yet in the same homogeneous degree.

The character-preserving Cartesian/two-port lower does not start from the
global edge sum alone.  It first needs **centerwise off-diagonal neighbor
coherence**.  A mode at the bare pair-\(\ell^2\) scale can be entirely
diagonal after this first Cauchy step.

On a \(K\)-center homogeneous book, the exact threshold is
\[
\boxed{
|S|^2>KQ
}
\]
(up to the standing subpower/fixed-role factors), not merely
\[
|S|^2\gtrsim Q.
\]

Thus the current joint-Parseval lower is a legitimate spectral placement
result, but by itself it is one full factor \(K\) short of forcing a signed
two-port wedge.

---

## 1. Edge amplitudes on one synchronized book

Let
\[
\mathcal B=\{1,\dots,K\}
\]
be a root-private synchronized book.

For one already-legitimate joint spectral mode write the directed
center-neighbor amplitude as
\[
a_{rs},
\qquad r\ne s.
\]

No special form is needed in the first calculation.

Put
\[
L_r:=\sum_{s\ne r}a_{rs},
\tag{1}
\]
\[
S:=\sum_rL_r=\sum_{r\ne s}a_{rs},
\tag{2}
\]
and
\[
Q:=\sum_{r\ne s}|a_{rs}|^2.
\tag{3}
\]

The quantity \(Q\) is exactly the pair-atom \(\ell^2\) mass recovered by the
weighted joint Parseval theorem.

---

## 2. The first signed Cartesian amplification sees
## \(\sum_r|L_r|^2-Q\)

At one fixed center \(r\),
\[
|L_r|^2
=
\sum_{s\ne r}|a_{rs}|^2
+
\sum_{\substack{s,u\ne r\\s\ne u}}
a_{rs}\overline{a_{ru}}.
\tag{4}
\]

Therefore the total signed off-diagonal neighbor correlation is
\[
\boxed{
\mathcal C
:=
\sum_r
\sum_{\substack{s,u\ne r\\s\ne u}}
a_{rs}\overline{a_{ru}}
=
\sum_r|L_r|^2-Q.
}
\tag{5}
\]

This is the quantity which becomes the two-port walk carrier before the
common-boundary square.

A lower bound only on \(Q\) does not make \(\mathcal C\) positive.

---

## 3. What a global mode lower actually implies

Cauchy over the \(K\) center records gives
\[
|S|^2
=
\left|\sum_rL_r\right|^2
\le
K\sum_r|L_r|^2.
\]
Hence
\[
\boxed{
\sum_r|L_r|^2
\ge
\frac{|S|^2}{K}.
}
\tag{6}
\]

Insert this into (5):
\[
\boxed{
\mathcal C
\ge
\frac{|S|^2}{K}-Q.
}
\tag{7}
\]

Consequently a positive signed wedge is guaranteed only once
\[
\boxed{
|S|^2>KQ.
}
\tag{8}
\]

If one wants a fixed fraction of the diagonal scale,
\[
\mathcal C\ge\eta Q,
\]
then one needs
\[
\boxed{
|S|^2\ge(1+\eta)KQ.
}
\tag{9}
\]

This is the exact homogeneous threshold.

---

## 4. The current joint-Parseval lower is one factor \(K\) below (8)

The weighted heavy-strip Parseval theorem gives, on the effective-support
branch,
\[
\mathcal V_{\rm np}\gtrsim Q.
\]

Since this is a normalized average over genuine joint modes, it guarantees
at least one mode with
\[
|S|^2\gtrsim Q.
\tag{10}
\]

But (8) requires
\[
|S|^2\gtrsim KQ.
\tag{11}
\]

For a polynomial book,
\[
K=n^{\delta-o(1)},
\]
the gap is polynomial.

Thus no field-size or character-count factor is missing.  The missing factor
is exactly the **number of center records in the synchronized book**.

---

## 5. Sharp Fourier-matrix model

The loss in (7) is not an artefact of Cauchy.

Take \(K\)th roots of unity
\[
\omega=e^{2\pi i/K}
\]
and, temporarily allowing the harmless diagonal, define
\[
a_{rs}:=\omega^{rs},
\qquad
0\le r,s<K.
\tag{12}
\]

Then
\[
Q=K^2.
\tag{13}
\]

For every \(r\ne0\),
\[
L_r=\sum_{s=0}^{K-1}\omega^{rs}=0,
\]
while
\[
L_0=K.
\]
Therefore
\[
\boxed{
|S|^2=K^2=Q,
}
\tag{14}
\]
and
\[
\boxed{
\sum_r|L_r|^2=K^2=Q.
}
\tag{15}
\]

Hence
\[
\boxed{
\mathcal C=0.
}
\tag{16}
\]

So a genuine mode can have global squared amplitude exactly at the
pair-\(\ell^2\) scale while producing **no signed off-diagonal two-port
mass at all**.

Deleting the diagonal \(r=s\) perturbs all displayed quantities only by
\(O(K)\); the polynomial factor \(K\) between (10) and (11) remains sharp.

This is the correct abstract sharpness model for the present amplification
order.

---

## 6. Homogeneous dyadic weights

On a dyadic q-row block
\[
m_r\asymp G^{-1},
\]
one physical covariance atom has magnitude
\[
|a_{rs}|\asymp G^{-2}.
\]

Thus
\[
Q\asymp K^2G^{-4}.
\tag{17}
\]

The current Parseval theorem supplies a mode at scale
\[
|S|^2\gtrsim K^2G^{-4}.
\tag{18}
\]

But the signed two-port threshold is
\[
\boxed{
KQ
\asymp
K^3G^{-4}.
}
\tag{19}
\]

Again the exact deficit is one factor \(K\), independent of \(G\).

The new symmetric-completion upper
\[
A^2J^3
\]
does not change this lower-amplification threshold; it improves the upper
only after a genuine signed two-port carrier has survived.

---

## 7. Relation to the generic CP35 lower

The general character-preserving lower uses
\[
\mathcal P_\chi
=
\sum_r
\frac{|L_\chi(r)|^2}{N_{g(r)}^2}
\]
and subtracts the same-code/diagonal contribution before port splitting.

The present calculation is the complete-book homogeneous version of exactly
that step.

It shows that replacing the CP35 hypothesis by

> “joint Parseval found a nonprincipal mode of size \(Q\)”

is invalid.

One needs either:

1. a mode with a \(K\)-fold coherent excess over \(Q\); or
2. a centerwise spectral lower directly controlling
   \[
   \sum_r|L_r|^2-Q;
   \]
3. a different amplification which starts from pair atoms and does not
   resquare through the center-neighbor star.

---

## 8. What a valid heavy-strip successor must prove

The projection-order problem is now more precise.

### A. Centerwise joint Parseval / local character energy

Prove directly on the physical strip that
\[
\boxed{
\mathbb E_{\gamma,\xi,\chi\ne1}
\sum_r
\left|
\sum_s a_{rs}(\gamma,\xi,\chi)
\right|^2
}
\]
has a polynomial excess over \(Q\).

This is stronger than global joint Parseval and is exactly in the degree
needed by the two-port wedge.

### B. Physical exclusion of the Fourier-matrix sharpness pattern

Use the cubic coupling, fixed exact level, fixed p-row pair, and root-private
structure to show that the actual phase matrix
\[
a_{rs}
=
m_rm_s\,
e_q(\gamma\tau_{rs}+\xi H_{rs})
\chi(c_{rs})
\]
cannot have the row-orthogonality pattern of Section 5 on all modes carrying
the scalar lower.

### C. Pair-atom-level operator route

Construct a legal TT* upper directly for the pair-atom spectral quantity
\(Q\), without first forming two distinct neighbors at one center.

The existing two-port four-word upper is one degree later and therefore
cannot be compared to \(Q\) without an additional lower-amplification step.

---

## 9. Updated frontier

The heavy-strip signed route has now separated into three exact arrows:

1. positive zero-curl strip
   \[
   \longrightarrow
   \]
   pair-atom \(Q\): **PROVED**;

2. pair-atom \(Q\)
   \[
   \longrightarrow
   \]
   genuine nonprincipal joint spectral mode at scale \(Q\): **PROVED**;

3. joint mode at scale \(Q\)
   \[
   \longrightarrow
   \]
   signed two-port off-diagonal carrier: **NOT IMPLIED; requires an extra
   factor \(K\)**.

So the next useful theorem is centerwise, not another global Parseval or
fourth-edge fibre statement.

No global STATUS.md or HANDOFF.md edit is made.
