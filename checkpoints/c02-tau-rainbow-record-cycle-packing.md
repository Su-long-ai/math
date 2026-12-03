# C02 checkpoint 26 — pack polynomially many edge-disjoint tau-rainbow record cycles

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED quantitative packing upgrade of checkpoint 24. Scalar eighth remains open.

Checkpoint 24 lifts the maximal-band active row graph to a physical-record
graph \(G_{\rm rec}\) with

\[
|E(G_{\rm rec})|\ge n^{2+\delta-o(1)},
\qquad
|V(G_{\rm rec})|\le n^{2+o(1)},
\]

and proves that the exact switching frequency

\[
\tau(q,q')=A(q')-A(q)
\]

has only \(M^{o(1)}\) local multiplicity.

After the subpower properization, the original exact \(\tau\) is a proper
edge-coloring and the graph still has \(n^{2+\delta-o(1)}\) edges.

The standard rainbow-cycle theorem can therefore be used **greedily**.
For one fixed
\[
k>\frac{2}{\delta},
\]
the graph contains not merely one but

\[
\boxed{
n^{2+\delta-o(1)}
}
\]

pairwise edge-disjoint exact-\(\tau\)-rainbow \(C_{2k}\)'s.

Every packed cycle is a physical record cycle and satisfies

\[
\sum_i\varepsilon_i\tau_i=0,
\qquad
\sum_i\varepsilon_iJ_i=0.
\]

This creates a large supply of closed words on which a genuinely
non-coboundary A02/B03/A05 invariant may be pigeonholed.

## 1. Properized record graph

Start from checkpoint 24 after all standard A05 physical-conflict thinning
and exact-\(\tau\) properization.

Call the resulting graph \(G_0\).

Then

\[
\boxed{
E_0:=|E(G_0)|
\ge n^{2+\delta-o(1)},
}
\tag{1}
\]

\[
\boxed{
N_0:=|V(G_0)|
\le n^{2+o(1)}.
}
\tag{2}
\]

The original exact switching frequency is a proper edge-coloring of \(G_0\).

## 2. Rainbow extremal threshold

For a fixed integer \(k\ge2\), Janzer's proper-color rainbow even-cycle
theorem gives

\[
\operatorname{ex}^*(N,C_{2k})
\ll_k
N^{1+1/k}.
\tag{3}
\]

Choose

\[
k>\frac{2}{\delta}.
\tag{4}
\]

Then

\[
N_0^{1+1/k}
\le
n^{2+2/k+o(1)}
=
o\!\left(n^{2+\delta-o(1)}\right).
\tag{5}
\]

Thus there is a fixed \(\eta=\eta(\delta)>0\) such that, for all large \(n\),

\[
C_kN_0^{1+1/k}
\le
n^{2+\delta-\eta}
\ll
E_0.
\tag{6}
\]

## 3. Greedy edge-disjoint packing

Initialize
\[
H_0=G_0.
\]

As long as

\[
|E(H_j)|>
C_kN_0^{1+1/k},
\]

the inherited exact-\(\tau\) coloring is still proper, so \(H_j\) contains a
rainbow \(C_{2k}\).

Remove the \(2k\) edges of that cycle and continue.

When the process stops, at most

\[
C_kN_0^{1+1/k}
=
o(E_0)
\]

edges remain.

Therefore the number \(\mathcal N_{\rm cyc}\) of removed cycles satisfies

\[
2k\,\mathcal N_{\rm cyc}
\ge
E_0-o(E_0).
\]

Since \(k=O_\delta(1)\),

\[
\boxed{
\mathcal N_{\rm cyc}
\ge
n^{2+\delta-o(1)}.
}
\tag{7}
\]

The cycles are pairwise edge-disjoint by construction.

## 4. Exact labels on every packed cycle

Let one packed cycle be

\[
q_1q_2\cdots q_{2k}q_1.
\]

Because the coloring is the original exact switching frequency,

\[
\boxed{
\tau_1,\ldots,\tau_{2k}
\text{ are pairwise distinct.}
}
\tag{8}
\]

Checkpoint 25 identifies the two record potentials

\[
A(q),
\qquad
B_t(q)=4R(q)-k(q)^2.
\]

Thus, with cyclic orientation,

\[
\boxed{
\sum_i\tau_i=0,
}
\tag{9}
\]

\[
\boxed{
\sum_iJ_i=0.
}
\tag{10}
\]

Every cycle also retains the physical B03/A02 labels on its constituent
record transitions.

## 5. Edge-disjointness is the correct packing notion

Different packed cycles may share record vertices.  This is harmless for the
next counting step:

- no covariance atom / record-transition edge is reused;
- any edge-local invariant \((J,\tau,W_\square,\ldots)\) is therefore
  charged at most once across the packing;
- the original row-normalized physical witness attached to an edge is also
  used at most once.

If a later theorem requires vertex-disjoint cycles, one can perform a
separate bounded-degree pruning, but no such stronger claim is made here.

## 6. Capacity consequence for any edge code

Let
\[
\mathfrak c(e)
\]
be any deterministic exact code attached to a record-transition edge.

Suppose one proves that for each fixed code value, at most
\[
M^{o(1)}L
\]
edges of \(G_0\) carry that value.

Since the packed cycles use
\[
n^{2+\delta-o(1)}
\]
distinct edges in total, their union must realize at least

\[
\boxed{
\frac{n^{2+\delta-o(1)}}{L}
}
\tag{11}
\]

different code values.

Thus any future bounded-fibre theorem for a genuinely non-coboundary edge
code immediately becomes a global support lower bound **on the same packed
closed-word carrier**, without another cycle extraction.

This is the intended interface for the A02 centered switching code or an
A05/B03 edge holonomy.

## 7. Live successor

The two coboundary labels \(J,\tau\) are already understood and cannot alone
create saving.

The next target is an exact edge code \(\mathfrak c\) satisfying both:

1. it is genuinely non-coboundary on the record graph;
2. it has a small global or rooted fibre on the fixed-\((p_0,t_0)\) bad
   cell.

The leading candidate is the A02 centered switching invariant
\[
W_\square=-\xi\zeta
\]
together with one exact lift/turn label.

The packing (7) supplies enough edge-disjoint closed words that even a
moderate additional fibre saving can be amplified.

No scalar-eighth closure is claimed.
