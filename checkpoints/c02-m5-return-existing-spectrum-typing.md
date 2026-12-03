# C02 checkpoint — m=5 return colour is a genuine second voltage, but not the current spectral group coordinate

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED operator-typing no-go + exact off-diagonal return classification. Scalar eighth remains OPEN.

The current return-Sidon branch has a fixed first differing Laurent order
\[
m\in\{2,\ldots,17\}.
\]
Main now identifies the low-order active coordinates exactly:

- \(m=2\): the existing multilevel B04 voltage;
- \(m=5\): the second additive B04 voltage
  \[
  E(F)=c_5(F)+c_2(F)^2;
  \]
- \(m=8\): the Heisenberg central coordinate after the first two additive coordinates agree.

The \(m=2\) branch is already spectrally legal because \(c_2\) is exactly
the additive coordinate already present in the physical voltage projector.

This checkpoint audits the next branch, \(m=5\).

The conclusion is two-sided:

1. **positive:** on the return-Sidon theta every nontrivial off-diagonal
   parallelogram for the *existing* physical frequency group has a nonzero
   order-five B04 return;
2. **negative:** the existing multiplicative quotient-character axis is not
   an additive Fourier axis for \(E\). Small physical fibres, even fibre one,
   do not justify reusing that character average as a second-voltage
   projector.

Thus the \(m=5\) branch is now sharply typed as a
**nonzero-second-voltage return / spectral-spike inverse problem**.
No local \(E\)-fibre or additive-moment theorem is missing.

---

## 1. Exact second additive coordinate

For every all-unity tangent-to-identity B04 germ
\[
F(W)=W+c_2(F)W^{-2}+c_5(F)W^{-5}+O(W^{-6}),
\]
define
\[
\boxed{
E(F):=c_5(F)+c_2(F)^2.
}
\tag{1}
\]

The exact composition law proved on main is
\[
\boxed{
E(F_2\circ F_1)=E(F_1)+E(F_2),
}
\tag{2}
\]
and
\[
\boxed{
E(F^{-1})=-E(F).
}
\tag{3}
\]

For one physical edge,
\[
E(e)
=
-81a^4t_e^2
\frac{j_er_e(A_e+B_e-C_e-D_e)}{h_e^3}.
\tag{4}
\]

So \(E\) is the second exact additive B04 voltage.  It is not a formal
auxiliary colour.

---

## 2. What the m=5 prefix means

Take the fixed-order return-Sidon subtheta from the integrated C01/C08
checkpoints.  Write its arms as
\[
F_i,\qquad i\in I.
\]

On the \(m=5\) branch all coefficients below order five agree. In particular
\[
\boxed{
c_2(F_i)=C_*
\qquad(i\in I).
}
\tag{5}
\]

Put
\[
e_i:=E(F_i).
\]
Since \(C_*\) is common,
\[
e_i-e_j
=
c_5(F_i)-c_5(F_j).
\tag{6}
\]

The return-Sidon extraction therefore gives
\[
\boxed{
e_j-e_i=e_\ell-e_k,\quad i\ne j,\ k\ne\ell
\Longrightarrow
(i,j)=(k,\ell).
}
\tag{7}
\]

Equivalently, the \(e_i\) form a directed Sidon set.

For two arms,
\[
E(F_i^{-1}F_j)=e_j-e_i,
\tag{8}
\]
while
\[
c_2(F_i^{-1}F_j)=0.
\]
Thus every nontrivial two-arm return is already nonidentity at order five.

---

## 3. Existing physical spectral group

The present C07/C01 second-frequency moment uses the genuine group
\[
\boxed{
G=\mathbf F_p^+\times\mathbf F_p^\times.
}
\tag{9}
\]

One physical arm/state carries a primal label
\[
\ell_i=(S_i,P_i),
\]
where:

- \(S_i\) is the already-existing additive voltage / graph-gap coordinate;
- \(P_i\) is the actual multiplicative B09 quotient-phase coordinate.

The existing character family is
\[
e_p(\xi S_i)\chi(P_i).
\]

Its fourth moment imposes
\[
\boxed{
S_i+S_j=S_k+S_\ell,
\qquad
P_iP_j=P_kP_\ell.
}
\tag{10}
\]

There is no second additive Fourier coordinate in (10).

On the \(m=5\) return-prefix family, (5) says the first additive path
coordinate is common.  Up to the fixed nonzero normalization between
\(c_2\) and the physical multilevel voltage,
\[
\boxed{
S_i=S_*
}
\tag{11}
\]
on the return-Sidon arm family.

Hence the additive equation in (10) is automatic:
\[
S_*+S_*=S_*+S_*.
\]

The entire off-diagonal spectral relation is therefore carried by
\[
\boxed{
P_iP_j=P_kP_\ell.
}
\tag{12}
\]

---

## 4. Every nontrivial existing spectral parallelogram has nonzero second return

Take a solution of (10) inside the \(m=5\) return-Sidon family.

Suppose also
\[
e_i+e_j=e_k+e_\ell.
\tag{13}
\]

Rearranging,
\[
e_i-e_k=e_\ell-e_j.
\]
If both differences are nonzero, directed Sidon (7) gives
\[
(i,k)=(\ell,j),
\]
which is one of the two trivial Wick pairings.

If one difference is zero, then the other is zero too, giving the other
trivial pairing.

Therefore:
\[
\boxed{
\text{non-Wick solution of (10)}
\Longrightarrow
e_i+e_j-e_k-e_\ell\ne0.
}
\tag{14}
\]

Now form the balanced exact physical return word
\[
\mathcal R
=
F_i\circ F_j\circ F_\ell^{-1}\circ F_k^{-1}
\]
with the convention adjusted only by the fixed path-order choice.

By (2)--(3),
\[
c_2(\mathcal R)=0
\]
and
\[
\boxed{
E(\mathcal R)
=
e_i+e_j-e_k-e_\ell.
}
\tag{15}
\]

Since \(c_2(\mathcal R)=0\),
\[
E(\mathcal R)=c_5(\mathcal R).
\]
Thus (14) gives
\[
\boxed{
\text{every non-Wick existing spectral parallelogram on the m=5
return-Sidon theta is a nonidentity physical return already at }W^{-5}.
}
\tag{16}
\]

So the \(m=5\) off-diagonal fourth-moment mass contains **no**
zero-second-voltage / identity-through-order-five component.

This is a structural gain: all of it is routed to the genuinely nonzero
second-return branch.

---

## 5. Why the current character axis cannot be relabelled as E

The additive Sidon fourth-moment theorem in \(E\) is
\[
\frac1p\sum_\eta
\left|
\sum_i w_i e_p(\eta e_i)
\right|^4
\ll
\left(\sum_i|w_i|^2\right)^2.
\tag{17}
\]

Equation (17) is ready to use **only if** the scalar operator already
contains the additive \(E\)-frequency, or an exact unitary reindexing of it.

The current multiplicative character average instead tests (12).

Small fibres of the physical map
\[
i\longmapsto(S_i,P_i)
\]
do not identify these two orthogonalities.

The following exact abstract model shows why.

Choose an integer \(K\ge2\), a prime \(p\) large enough that
\[
2\cdot4^{K-1}<p,
\]
and an element \(g\in\mathbf F_p^\times\) of multiplicative order \(>2K\).
Put
\[
\boxed{
e_i=4^i,\qquad
P_i=g^i,
\qquad 0\le i<K.
}
\tag{18}
\]

The \(e_i\) are Sidon: equality
\[
4^i+4^j=4^k+4^\ell
\]
holds as an ordinary integer equality (no wrap modulo \(p\)), and uniqueness
of base-four expansion gives only the trivial pairings.

The \(P_i\) are all distinct, so the state-to-\(P\) fibre is exactly one.

But
\[
\boxed{
P_iP_j=P_kP_\ell
\iff
i+j=k+\ell
}
\tag{19}
\]
in the stated range, and (19) has
\[
\Theta(K^3)
\]
ordered solutions.

Thus one may simultaneously have:

- perfect fibre one in the existing multiplicative label;
- diagonal additive energy in the second-voltage label;
- cubic-size multiplicative parallelogram energy.

This is not asserted to be a physical cubic-root realization.  It is a
typing countermodel: **no theorem using only bounded fibres / injectivity can
convert the existing multiplicative character average into the additive
\(E\)-Fourier moment.**

In particular, attaching \(E\) as a deterministic refinement does not
create a new \(p^{-1}\) normalization.

---

## 6. Exact safe use of E

Although \(E\) is not a free spectral axis, it is a legitimate deterministic
physical return colour.

Equation (16) gives the safe implication:
\[
\boxed{
\text{m=5 off-diagonal spectral rectangle}
\Longrightarrow
\text{nonzero second-voltage B04 return}.
}
\tag{20}
\]

Moreover the integrated \(B_h\)-subtheta theorem applies directly to the
\(e_i\), so every prescribed fixed-length balanced return relation in this
coordinate is at diagonal/Wick scale **if equality of the \(E\)-return is
already present in the physical trace**.

What is not allowed is to append that equality artificially.

---

## 7. Updated m=5 frontier

The \(m=5\) branch no longer needs:

- another fixed-\(E\) physical fibre theorem;
- another additive-energy theorem;
- another \(B_h\) extraction;
- another local two-edge germ calculation.

All of those are already stronger than necessary.

The remaining theorem must use the physical origin of a second-frequency
spike.

A large off-diagonal current spectral moment means many physical
parallelograms satisfying (12).  By (20), every such nontrivial
parallelogram is simultaneously a nonzero order-five return.

Therefore the sharp successor is:

> **m=5 spectral-spike inverse.**  
> Show that a power-large family of physical quotient-phase parallelograms
> on the voltage-equal theta forces a power-large common-boundary /
> cycle-rich family on which the coefficient phase is a root coboundary.
> Then use the already nonzero second B04 voltage return (20) to force a
> terminal-cofactor / nonidentity-return obstruction.

This is the first point where the actual rank-one root coefficient origin,
rather than local algebraic fibres, is essential.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
