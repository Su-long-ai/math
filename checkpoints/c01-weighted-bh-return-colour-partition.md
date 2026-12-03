# C01 checkpoint — weighted B_h partition preserves polynomial reciprocal-row mass on a fixed return-colour fan

**Status: PROVED weighted combinatorial interface for the higher-return theta. Scalar eighth remains OPEN because the preceding weighted fixed-order prefix extraction is a separate step.**

The existing return-theta machinery proves that, once a common first-return order
\[
m
\]
has been fixed, the arm coefficients
\[
a_i=c_m(F_i)\in\mathbf F_p
\]
contain a large \(B_h\) subset for every fixed \(h\ge2\).  The corresponding \(2h\)-th moment is diagonal for arbitrary complex weights.

What was not yet recorded is a **weighted extraction guarantee**: a purely cardinality-based \(B_h\) subset might in principle discard the arms carrying most of the reciprocal-row mass.

This checkpoint removes that gap **inside any already-fixed return-order fan**.

Let
\[
A=\{a_1,\ldots,a_N\}\subset\mathbf F_p
\]
be distinct return colours, with arbitrary nonnegative arm masses
\[
\omega_i\ge0.
\]
Assume
\[
p>h.
\]

Then \(A\) can be partitioned into at most
\[
\boxed{
C_h\,N^{\,1-\frac1{2h-1}}
}
\]
\(B_h\)-sets.

Consequently one block \(B\subset A\) satisfies
\[
\boxed{
\sum_{a_i\in B}\omega_i
\ge
c_h\,N^{-\,1+\frac1{2h-1}}
\sum_{i=1}^N\omega_i.
}
\]

For \(h=2\) this is a partition into
\[
O(N^{2/3})
\]
Sidon sets and one Sidon block keeps at least
\[
\Omega(N^{-2/3})
\]
of **any** prescribed nonnegative physical mass.

Taking
\[
\omega_i=|w_i|^2
\]
gives the exact weighted interface needed by the return-moment theorem.

No equal-weight or dyadic regularization is required at this stage.

---

## 1. Greedy B_h extraction lemma

Recall that \(S\subset\mathbf F_p\) is a \(B_h\)-set if
\[
x_1+\cdots+x_h
=
y_1+\cdots+y_h
\]
with \(x_i,y_i\in S\) implies equality of the two multisets.

We first prove:

> **Lemma.** Every \(R\)-element subset \(T\subset\mathbf F_p\), \(p>h\), contains a \(B_h\) subset of size
> \[
> \ge c_h R^{1/(2h-1)}.
> \]

Build \(S\subset T\) greedily.

Suppose \(|S|=s\).  A candidate
\[
x\in T\setminus S
\]
is forbidden only if adding \(x\) creates a new nontrivial \(h\)-sum equality.

Cancel every common occurrence of \(x\) from the two sides.  Since the old set \(S\) is already \(B_h\), any genuinely new relation must leave a nonzero net multiplicity
\[
k x
\]
on one side, with
\[
1\le |k|\le h.
\]

Thus
\[
k x
=
\sum_{\nu=1}^{r}u_\nu
-
\sum_{\mu=1}^{s'}v_\mu,
\tag{1}
\]
where all \(u_\nu,v_\mu\in S\) and
\[
r+s'\le2h-1.
\]

Because \(p>h\), every such nonzero \(k\) is invertible in \(\mathbf F_p\).  Hence once:
- \(k\);
- the at most \(2h-1\) old elements;
- their signs / multiplicities

are fixed, there is at most one forbidden value of \(x\).

Therefore the number of forbidden field values is at most
\[
C_h(1+s)^{2h-1}
\tag{2}
\]
for a constant depending only on \(h\).

As long as
\[
C_h(1+s)^{2h-1}<R-s,
\]
there remains an admissible candidate.

Hence the greedy process reaches
\[
\boxed{
|S|
\ge
c_h R^{1/(2h-1)}.
}
\tag{3}
\]

This is the standard finite-group greedy \(B_h\) exponent, written in the form needed here.

---

## 2. Partition into B_h blocks

Starting with \(A_0=A\), repeatedly extract a \(B_h\) subset
\[
B_j\subset A_j
\]
with
\[
|B_j|
\ge
c_h |A_j|^\alpha,
\qquad
\alpha=\frac1{2h-1},
\]
and set
\[
A_{j+1}=A_j\setminus B_j.
\]

Let
\[
R_j=|A_j|.
\]

While \(R_j>0\),
\[
R_{j+1}
\le
R_j-c_hR_j^\alpha.
\tag{4}
\]

The number \(J\) of extraction stages is bounded by the discrete analogue of
\[
\int_0^N x^{-\alpha}\,dx,
\]
so
\[
\boxed{
J
\le
C_h N^{1-\alpha}
=
C_hN^{\,1-\frac1{2h-1}}.
}
\tag{5}
\]

Thus
\[
A
=
\bigsqcup_{j=1}^{J}B_j
\]
is a partition into the claimed number of \(B_h\) blocks.

No property of the weights has been used.

---

## 3. Weighted pigeonhole

Give each colour \(a_i\) an arbitrary nonnegative mass
\[
\omega_i.
\]

For one block put
\[
W_j
=
\sum_{a_i\in B_j}\omega_i.
\]

Since the blocks partition \(A\),
\[
\sum_{j=1}^{J}W_j
=
W
:=
\sum_i\omega_i.
\]

Therefore some block satisfies
\[
W_j\ge W/J.
\]

Using (5),
\[
\boxed{
W_j
\ge
c_h
N^{-\,1+\frac1{2h-1}}
W.
}
\tag{6}
\]

This is valid for completely irregular weights.

---

## 4. Sidon specialization

For
\[
h=2,
\qquad
\alpha=\frac13.
\]

Hence any \(N\)-point return-colour set can be partitioned into
\[
\boxed{
O(N^{2/3})
}
\]
directed-Sidon blocks.

One block carries at least
\[
\boxed{
\Omega(N^{-2/3})
}
\]
of any assigned nonnegative mass.

If
\[
\omega_i=|w_i|^2,
\]
then
\[
\sum_{i\in B}|w_i|^2
\ge
cN^{-2/3}
\sum_{i=1}^{N}|w_i|^2.
\tag{7}
\]

On that block the exact fourth moment in the return colour is diagonal:
\[
\frac1p\sum_\xi
\left|
\sum_{i\in B}w_i e_p(\xi a_i)
\right|^4
\le
2\left(\sum_{i\in B}|w_i|^2\right)^2.
\tag{8}
\]

So, **conditional on already being in one fixed-order fan**, the Sidon passage costs only the explicit polynomial factor \(N^{2/3}\) in squared mass, not an uncontrolled loss of the heavy physical arms.

---

## 5. General B_h weighted moment interface

For the selected block \(B\), the existing return-theta theorem gives
\[
\frac1p\sum_{\xi}
\left|
\sum_{i\in B}w_i e_p(\xi a_i)
\right|^{2h}
\le
h!
\left(\sum_{i\in B}|w_i|^2\right)^h.
\tag{9}
\]

Together with (6), this means that for any nonnegative original arm mass
\[
\omega_i=|w_i|^2,
\]
one can retain a \(B_h\) block with
\[
\boxed{
\ell^2\text{-mass}
\ge
c_h
N^{-\,1+\frac1{2h-1}}
\times
\text{original fixed-order-fan }\ell^2\text{-mass}.
}
\tag{10}
\]

This is the exact weighted version of the deterministic \(B_h\) thinning.

---

## 6. Application to reciprocal-row weights

The physical arm coefficient may contain:
- the original reciprocal row factors;
- exact-level/carry amplitudes;
- deterministic B03/C02 path-code masks;
- finite role/orientation factors;
- already-retained Hilbert decorations.

Set
\[
\omega_i=|w_i|^2.
\]

Equation (10) applies without any regularity assumption.

Thus once the proof has produced a fixed-order return fan carrying physical \(\ell^2\) mass \(W\), the later \(B_h\) / Sidon extraction is **not** a purely unweighted operation: one can keep an explicit polynomial fraction of \(W\).

This removes one possible weighted/unweighted mismatch in the higher-return route.

---

## 7. What remains: weighted fixed-order prefix extraction

The theorem starts **after** a family with one common first-return order \(m\) has been selected.

C08 checkpoint 38 obtains such a family by an unweighted 16-level prefix-tree argument on the distinct truncated jets.

For arbitrary arm weights, it is possible in principle that most \(\ell^2\) mass follows one child at each prefix level and ends on only a few full jets.

Therefore the remaining weighted extraction question is now isolated:

\[
\boxed{
\text{either a broad fixed-order prefix node carries polynomial physical mass,}
}
\]
or
\[
\boxed{
\text{the physical mass concentrates on a small number of full }J_{17}\text{ jet cells.}
}
\]

The second alternative should be attacked using the already-proved local \(M^{o(1)}\) fibre of a fixed full jet.

No further weighted issue remains in the subsequent \(B_h\) thinning.

---

## 8. Successor

Prove the weighted prefix-tree dichotomy:

1. broad fixed-order node with enough \(\ell^2\) arm mass, then apply this checkpoint and the diagonal return moment; or
2. concentration on \(M^{o(1)}\)-fibre full-jet cells, which should force a heavy physical arm/path state and be charged by the existing harmonic-row / row-weight budget.

That is now the exact weighted operator interface for branch B.

No global STATUS.md or HANDOFF.md edit is made.
