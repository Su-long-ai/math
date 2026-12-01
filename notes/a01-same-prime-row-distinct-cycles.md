# A01 — one bad first-prime cell forces many row-distinct arithmetic cycles

Status: **PROVED reduction.**  The single-cell square-root barrier can be upgraded to endpoint-disjoint fixed-level cycles whose actual first-prime score-row colors are globally distinct.

Assume the A01 normalized weighted energy lower bound has produced one exact cell
\[
(p,t),\qquad t\ne0,\qquad p\mid t,
\]
with active score-row set
\[
G=\mathcal G_{p,t}
\]
of cardinality
\[
m:=|G|
\ge
n^{1+\delta/2-o(1)}
=
p^{1/2+\delta/4-o(1)}.
\tag{1}
\]

Choose **one retained physical record per active row**
\[
r_g=(x_g,y_g,z_g,w_g),
\qquad g\in G.
\tag{2}
\]
All records have the same exact scalar level \(t\), the same genuine first prime \(p\), and distinct row colors \(g\).

Reorder each record into A07 cycle notation:
\[
(x,y,c,d)=(x,y,w,z),
\tag{3}
\]
so
\[
P(x)-P(y)+P(c)-P(d)=t.
\]
The first-prime row color is
\[
\boxed{
g\equiv P(x)-P(y)
\equiv P(d)-P(c)
\pmod p.
}
\tag{4}
\]

## 1. The row color is already a globally proper edge color

Because the family (2) contains exactly one record for every \(g\in G\), no two record edges in the whole selected family have the same \(g\).

In particular:

- two edges incident to one graph root never repeat \(g\);
- two edges anywhere on a cycle never repeat \(g\);
- no additional \(M^{o(1)}\) thinning is needed to make \(g\) proper.

This is stronger than the rooted local bound that would follow from first-prime score injectivity.

## 2. The A07 arithmetic-color thinning preserves the row colors

Apply A07's fixed-level cycle preparation to the selected family (2).

The rooted fixed-level theorems give subpower local multiplicity for the existing A07 colors
\[
h,\qquad A,\qquad B
\]
and for the two complementary label roots
\[
c,\qquad d.
\]
Greedy conflict thinning therefore retains
\[
e\ge M^{-\nu}m
\tag{5}
\]
edges for every fixed \(\nu>0\), while making
\[
c,d,h,A,B
\]
proper edge colors.

Since the thinning only deletes edges, the first-prime row color \(g\) remains globally distinct as well.

Thus the final graph has **six simultaneous proper colors**
\[
\boxed{
g,\ c,\ d,\ h,\ A,\ B.
}
\tag{6}
\]

## 3. Quantitative long-cycle amplification in the one-prime cell

Put
\[
D=e/n.
\]
A07's Janzer cycle extraction applies once
\[
D\ge C_k n^{1/k}.
\]
Using (1) and (5), this holds for every fixed integer \(k\) with
\[
\boxed{
\frac1k<\frac{\delta}{2},
}
\tag{7}
\]
after choosing \(\nu>0\) sufficiently small.

The number of ordered good \(2k\)-cycles is then
\[
\gg_k D^{2k}.
\]
Since
\[
m/n
\ge
n^{\delta/2-o(1)},
\]
we obtain
\[
\boxed{
Z^{g,hAB}_{k,p,t}
\ge
n^{k\delta-o(1)}.
}
\tag{8}
\]

Every cycle is entirely contained in the **same exact level \(t\)** and the **same genuine first prime \(p\)**.

## 4. Exact structure of every cycle

Write one ordered cycle as
\[
(x_i,y_i,c_{2i-1},d_{2i-1}),
\qquad
(x_{i+1},y_i,c_{2i},d_{2i}),
\qquad
x_{k+1}=x_1.
\tag{9}
\]

For all \(2k\) record edges:

1. all \(6k\) physical roots are pairwise distinct;
2. all complementary roots \(c_j,d_j\) are pairwise distinct;
3. all edge values
   \[
   h_j,\ A_j,\ B_j
   \]
   are pairwise distinct;
4. all actual first-prime score-row colors
   \[
   \boxed{g_1,\ldots,g_{2k}}
   \]
   are pairwise distinct;
5. every edge retains the A01 first-prime generic package:
   \[
   p\nmid h_jq_jR_j\Omega_j
   \]
   and the two first chords form a nondegenerate secant on one smooth score cubic \(C_{g_j}\).

Thus the cycle simultaneously traverses \(2k\) **different smooth score cubics** over the same field \(\mathbf F_p\).

## 5. Exact transition identities and row colors

Put
\[
b_j=P(c_j)-P(d_j).
\]
The fixed-level equations give
\[
\boxed{
P(x_{i+1})-P(x_i)
=
b_{2i-1}-b_{2i}.
}
\tag{10}
\]
Since
\[
t=
P(x_i)-P(y_i)+b_{2i-1}
=
P(x_{i+1})-P(y_i)+b_{2i},
\]
the exact first-pair scores are
\[
s_{2i-1}=P(x_i)-P(y_i)=t-b_{2i-1},
\]
\[
s_{2i}=P(x_{i+1})-P(y_i)=t-b_{2i}.
\tag{11}
\]
Modulo \(p\),
\[
\boxed{
g_j\equiv -b_j\pmod p
}
\tag{12}
\]
because \(p\mid t\).

Therefore the alternating cycle balance
\[
\sum_{i=1}^k(b_{2i-1}-b_{2i})=0
\]
is equivalently
\[
\sum_{i=1}^k(s_{2i}-s_{2i-1})=0
\tag{13}
\]
and, modulo \(p\),
\[
\sum_{i=1}^k(g_{2i}-g_{2i-1})=0.
\tag{14}
\]

Equation (14) alone is tautological and is **not** the needed contradiction.  The new usable input is that the \(g_j\)'s are all distinct and each edge also carries the nonzero secant/resultant coordinates.

## 6. Why this excludes the known A08 sharpness mechanism

A08's linear active-row examples are one-parameter fixed-level families.  They show that linearly many distinct \(g\)-rows can exist under local genericity, but their construction does not supply the dense endpoint-disjoint cycle reservoir (8) at critical height.

A genuine A01 counterexample must now produce polynomially many cycles which simultaneously have:

- one common large prime \(p\asymp M\);
- \(2k\) distinct score-row colors \(g_j\);
- \(2k\) distinct rooted arithmetic colors \(h_j,A_j,B_j\);
- \(6k\) distinct physical roots;
- exact transition identities (10).

This is the correct object on which to compare powers of \(p\) against Archimedean height \(M\asymp p\).

## 7. Next

The next arithmetic step must use one **nontrivial first-prime equation per cycle edge**, beyond the redundant fact \(p\mid t\).

Two candidates are already available:

1. the smooth-secant equation on \(C_{g_j}\) together with nonzero secant determinant;
2. the A01 Type-II determinant/light-cone identities
   \[
   t\pm\Omega_j
   =
   (j_j\mp j'_j)(q_j\pm q'_j).
   \]

The goal is to eliminate the intermediate cycle roots and obtain a nonzero integer cycle invariant divisible by a high power of \(p\), whose Archimedean height grows more slowly at \(M\asymp p\).
