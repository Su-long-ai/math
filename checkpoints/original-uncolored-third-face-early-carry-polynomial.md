# Uncolored three-dimensional cubes: eliminating a nonzero top face

**PROVED in the conditional model (1) below. Not an unconditional saving
by a fixed power for the scalar eighth moment.**

Use exactly the [second-digit setup](original-rigid-second-digit-lifts-and-cube-exclusion.md):
\[
 f(x)=a x^3+b x^2+c x+e,\quad a\ne0,\qquad
 X\subset[-M,M]\cap\mathbb Z,\quad |X|=n,\quad M=n^{2+o(1)},\quad
 S=f(X),\quad |kS|\le n^{2+o(1)}\quad(k\ge 1\ \text{fixed}).                  \tag{1}
\]
Thus this is a test of the model forced by a **near-sixth** moment, not
a claim that a fifth-power excess forces that model.

For fixed \(12/13<\beta<1,\ 0<\eta<13\beta-12\) and almost every prime
\(p\in[n^\beta,2n^\beta]\), discard \(O(n^{1-\eta/2+o(1)})\) actual roots
by excluding entire residue classes \(r\bmod p\). In every remaining
class write \(x=r+pt,\ u=t\bmod p\) with \(0\le r<p\).
The map to \(u\) is injective, and the **whole** digit set \(U_r\), without
a second color, contains no cube
\[
          u(z)=u_0+\sum_{i=1}^3 h_i z_i,\quad z\in\{0,1\}^3,
                       \qquad h_1h_2h_3\ne 0 \text{ in }\mathbb F_p.         \tag{2}
\]
This includes coincident vertices and repeated steps. In particular:

* No nonconstant four-term progression occurs in any such \(U_r\).
* For each \(h\ne0\), \(U_r\cap(U_r-h)\) is difference-Sidon (at most
  one ordered representation of each nonzero difference). Every
  \(W\subset U_r\) satisfies \(|W|\ll |W-W|^{3/4}\).

The previous centered argument excluded four-cubes in a single color.
It used **zero** true top faces. Here we keep a potentially **nonzero**
integer top face as one common menu entry; even and odd degrees in
the free row parameter prevent an identity.

## Proof

Put \(m=n/p,\ H=1+M/p^2=m^{2+o(1)},\ Z=6S-6S\). By
[typical prime powers](original-typical-prime-powers-by-physical-extrapolation.md)
as applied in [§1 of the lift argument](original-rigid-second-digit-lifts-and-cube-exclusion.md#1-one-common-score-kernel-with-small-integer-carry),
\[
    K_i=\{D/p^i:D\in Z,\ p^i\mid D\},\quad
    |K_2|\le m^2 n^{o(1)},\quad |K_3|\le n^{o(1)},\quad
    \sum_r |X_r|^2\le n^{2+o(1)}/p .                                      \tag{3}
\]
These menus are fixed before \(r\) or a cube is chosen.

Write \(B=3ar+b,\ L=f'(r),\ \kappa=3ac-b^2\), so \(3aL=B^2+\kappa\).
Exclude \(B=0\) and all \(r\) satisfying \(LJ\equiv k\bmod p\) for
\(0<|J|\le 24H,\ k\in K_2\): this costs \(O(1+H|K_2|)\) residues since
\(H=o(p)\). For two equal-length lists in this row of length at most four,
let \(\Delta\) denote the difference of sums. Then
\[
 \Delta t\equiv\Delta(t^2)\equiv0\bmod p
   \quad\Longrightarrow\quad
 \Delta t=0\ \text{over }\mathbb Z,\qquad \Delta f/p^3\in K_3.              \tag{4}
\]
Indeed \(\Delta t=pJ,\ |J|\le24H\), and Taylor's exact expansion gives
\(\Delta f/p^2=LJ+B\Delta(t^2)+pa\Delta(t^3)\in K_2\).
In particular the singleton test gives injectivity.

Suppose (2). Use the unique true lifts at its vertices. The third
alternating sum of both \(u\) and \(u^2\) is zero; by (4) the lift is
an **integer** Boolean polynomial of degree at most two,
\[
          t(z)=t_0+\sum_i A_i z_i
              +p\sum_{\{i,j,k\}=\{1,2,3\},\ j<k} c_i z_jz_k,
        \qquad A_i\equiv h_i,\quad c_i\in\mathbb Z,\quad |c_i|\le24H .
\]
Here and below each \(i\) uses the complementary pair \(j,k\).
Let \(k_i\) be the \(z_jz_k\) coefficient in the Boolean reduction of
\(f(r+pt(z))\), divided by \(p^2\); let \(v\) be its \(z_1z_2z_3\)
coefficient divided by \(p^3\). They belong to \(K_2,K_3\), respectively,
by the two-face first-moment congruences and (4). In \(\mathbb F_p\),
\[
 T_i=k_i-L c_i=2B h_j h_k\ne0,\qquad
 v=6a h_1h_2h_3+2B\sum_i h_i c_i.                                         \tag{5}
\]
For the second formula, the linear term has no third face; in the quadratic
only a linear times a complementary quadratic survives, and in the cubic
only three distinct linears survive.

Now fix the **seven integers** \(c_i,k_i,v\). Regard \(B\) as an
indeterminate and \(L=(B^2+\kappa)/(3a)\). Drop menus with any identically
zero \(T_i\). Put
\[
        P=\prod_i T_i,\qquad
        G=3aP+2B^2\sum_i c_i\!\!\prod_{j\ne i}T_j .
\]
By (5), at the true row \(P=8B^3(h_1h_2h_3)^2\) and
\(v=2 h_1h_2h_3 G/P\). Consequently
\[
                    G^2-2v^2 B^3P=0 .                                     \tag{6}
\]
This polynomial in \(B\) has degree at most twelve. It is **not**
identically zero: \(G^2\) is even and the subtracted term odd, and the
value at infinity of \(G/P\) is
\(3a(1-2s)\ne0\bmod p\), where \(s=\#\{i:c_i\ne0\bmod p\}\)
and \(p>5,\ p\nmid a\). This includes \(v\equiv0\bmod p\), without
asserting \(v=0\) in the integers.

Each menu thus gives at most twelve possible rows. The total number
excluded is
\[
       O\big(1+H|K_2|+(H|K_2|)^3 |K_3|\big)
           \le m^{12} n^{o(1)}\ll p n^{-\eta+o(1)} .
\]
Cauchy with (3) proves the claimed loss in roots. A repeated ordered
nonzero difference in \(U_r\cap(U_r-h)\) makes a two-cube there with
both steps nonzero, and extending by \(h\) gives (2). Thus
\(|W\cap(W-h)|\ll |W-W|^{1/2}\) for every nonzero difference,
and summation gives \(|W|(|W|-1)\ll |W-W|^{3/2}\).

## Boundary and next test

The fifth-scale control \(X=n[1,n], f=x^3\) has \(T_8\ge n^5/4\) by
dilation and Cauchy. For \(p\asymp n^\beta,\ p\nmid n\), four consecutive
indices in each step-\(p\) raw progression give (2) with all \(h_i=n\bmod p\);
the third integer score face divided by \(p^3\) is \(6n^3\), **not zero**.
Hence a small bad-row budget cannot be asserted from the cardinalities
of \(X\) and its raw range alone. The new test still requires (1):
a typical row has only about \(m\) points in a field of size \(p\gg m^{12}\).
There is no combinatorial supply of cubes from those sizes. The next
question is whether the same score menus summed over primes can exclude
smaller patterns, or force a common constraint on digit sets with no
cube. This is not a solution of the original open node.