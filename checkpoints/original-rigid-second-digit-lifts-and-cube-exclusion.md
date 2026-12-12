# Rigid second-digit lifts and a forbidden-cube theorem

**PROVED conditional obstruction, not a solution of the unrestricted scalar moment.**
Write \(f(x)=a x^3+b x^2+c x+e\) with fixed integer coefficients, \(a\ne0\).
Suppose along a sequence
\[
 X\subset[-M,M]\cap\mathbb Z,\quad |X|=n,\qquad M=n^{2+o(1)},\qquad
 S=f(X),\qquad |kS|\le n^{2+o(1)}\quad(k\ge1\text{ fixed}).             \tag{1}
\]
This precise model would be forced on a large subset by \(T_8=n^{6-o(1)}\)
at critical height: see [the scalar inverse argument](original-short-bohr-rank-and-single-log-eighth-saving.md#3-back-to-the-full-unrestricted-scalar-moment).
Rename the extracted size \(n\); the height condition survives. Neither (1)
nor the conclusions below are assumed of a general \(n^{5+\delta}\) stock.

Fix an integer \(\ell\ge6\), \(4/5<\beta<1\) and \(0<\eta<5\beta-4\).
For almost every prime \(p\in[n^\beta,2n^\beta]\) put
\[
     m=n/p,\qquad H=1+M/p^2=m^{2+o(1)},\qquad R=\lfloor p n^{-\eta}/m^4\rfloor .
\]
There is one prime \(s=n^{o(1)}\) (depending on \(p,X,\ell\)) and a set of
good residues \(r\bmod p\) missing only \(O(n^{1-\eta/2+o(1)})\) roots of \(X\).
For each good residue use \(0\le r<p\), \(x=r+pt\), \(u=t\bmod p\).
Then:

* The map \(x\mapsto u\) is injective in that residue. In each single color
  \(x\bmod s\), take **any two lists of equal length at most \(\ell\)**,
  repetitions allowed. With \(\Delta\) denoting the difference of their sums,
  \[
      \Delta t\equiv0\bmod p,\quad |\Delta t^2|_p\le R
       \quad\Longrightarrow\quad
      \Delta t=0,\quad\Delta t^2\equiv0\bmod p,\quad \Delta f(x)=0.          \tag{2}
  \]
  Here \(|\cdot|_p\) is least absolute residue. The first and last equalities
  on the right are in **the integers**. Integer equality of the second moments is not asserted.
* Let \(U\subset\mathbb F_p\) be the \(u\)-image of one such monochromatic class.
  It contains no additive **five-dimensional cube** with all steps nonzero.
  If \(\beta>12/13\) and \(2\) is a nonsquare mod \(p\), it contains no
  **four-dimensional** one either (still with an exceptional \(o(p/\log p)\) primes).
  Coincident vertices or directions are allowed. Thus for every \(W\subset U\)
  \[
        |W|\ll |W-W|^{15/16},\qquad
        |W|\ll |W-W|^{7/8}\ \text{ in the four-dimensional case}.           \tag{3}
  \]
  In particular this is a hereditary power saving against *every* small-difference
  receiver for the second digit, without prescribing its orientation before \(p\).
* On the integer side, for every good \(r\), any nonconstant progression
  \(t_0+d[1,L]\), \(L\) of polynomial height, contains at most \(v\) true
  \(t\)'s (all colors combined) with
  \[
                      v^6\ \le\ n^{o(1)} L m^2(1+L^2/p).                  \tag{4}
  \]

## 1. One common score kernel, with small integer carry

The [fourth moment bound](original-cubic-image-fourth-and-global-eighth-saving.md#2-a-fourth-moment-with-arbitrary-weights)
and Cauchy give \(|2S|=n^{2+o(1)}\).
Apply [typical power projection](original-typical-prime-powers-by-physical-extrapolation.md)
to \(Y=2S\), of subpower doubling by (1), for \(h=2,3\).
For almost every \(p\), writing \(Z=\ell S-\ell S\),
\[
 K=\{z/p^2:z\in Z,\ p^2\mid z\},\quad
 |K|\le m^2n^{o(1)},\qquad |Z\cap p^3\mathbb Z|\le n^{o(1)}.              \tag{5}
\]
Indeed a representative of each \(Y\bmod p^h\) plus every kernel element
gives distinct integers of \(Y+Z\), of size at most \(n^{2+o(1)}\) by
Plünnecke–Ruzsa (pad the differences to a fixed multiple of \(Y-Y\)).
Take \(s\ne p\) avoiding all prime divisors of nonzero members of
\(Z\cap p^3\mathbb Z\). The forbidden list has length \(n^{o(1)}\) by (5)
and polynomial height, so such a prime of subpower size exists.

Write \(B_r=3ar+b\). If the two congruence tests on the left of (2) hold,
write \(\Delta t=pJ\) and \(\Delta t^2\equiv D\bmod p,\ |D|\le R\).
Here \(|J|\ll_\ell H\) by the true range of \(t\). The exact expansion
\[
        f(r+pt)= f(r)+p f'(r)t+p^2 B_r t^2+p^3 a t^3
\]
shows that \(\Delta f(x)/p^2\) is an integer \(k\in K\) and
\[
                  f'(r)J+B_r D\equiv k\bmod p.                            \tag{6}
\]
This holds even **without** a color condition. For every nonzero pair
\((J,D)\) in range the left side is a nonconstant polynomial of degree at most
two in \(r\) (\(p>5,\ p\nmid a,\ H=o(p)\)).
Exclude all roots of these equations over the indicated \(J,D,k\), and also
\(B_r=0\). There are \(O_\ell(1+HR|K|)=O(p n^{-\eta+o(1)})\) excluded residues.
The same kernel \(K\) works before any \(r\) is chosen.

For almost every such prime, \(\sum_r |X_r|^2\le n^{2+o(1)}/p\), where \(X_r\)
are the raw residue classes: average over the dyadic primes by counting the
boundedly many large prime divisors of each nonzero true difference,
include the diagonal, and use Markov. Cauchy gives the claimed count of
excluded roots. For a good residue (6) forces \(J=D=0\), hence
\(\Delta f(x)\in Z\cap p^3\mathbb Z\); the single color also forces
\(s\mid\Delta f(x)\), so it vanishes. Taking one root on each side proves
injectivity from \(J=0\) even without colors.

## 2. The cubic cannot be quadratic on a lifted five-cube

Suppose \(u(z)=u_0+\sum_i h_i z_i\in U\) on \(z\in\{0,1\}^k\) with all
\(h_i\ne0\). Each vertex has its unique true lift \(t(z)\).
In every three-face the parity lists of four vertices have the same first
and second \(u\)-moments modulo \(p\). By (2), the **integer** functions \(t(z)\)
and \(f(r+pt(z))\) have zero alternating sum on every three-face.
Consequently both have multilinear degree at most two (by Boolean finite differences).
Reduction mod \(p\) on the first one gives
\[
          t(z)=t_*+\sum_i A_i z_i+p\sum_{i<j} c_{ij}z_i z_j,\qquad
          A_i\equiv h_i\ne0\bmod p,\quad |c_{ij}|\ll H .                   \tag{7}
\]
All coefficients here are integers. In the Boolean ring \(z_i^2=z_i\) read
a triple coefficient of \(f(r+pt(z))\), divide by \(2p^3\) and reduce mod \(p\).
For \(X_{ij}=c_{ij}/(A_iA_j)\in\mathbb F_p\) one gets
\[
             X_{ij}+X_{ik}+X_{jk}=-3a/B_r=:S_0.                          \tag{8}
\]
Read the coefficient on any four indices \(I\), divide by \(p^4\), reduce
mod \(p\), and divide by \(\prod_{i\in I} A_i\):
\[
       2B_r\!\!\sum_{\{\{i,j\},\{k,l\}\}\text{ partition of }I}
              X_{ij}X_{kl}
           +6a\sum_{\{i,j\}\subset I} X_{ij}=0 .                           \tag{9}
\]
Indeed at the triple level only a linear times a quadratic and three linears
contribute; at the fourth level only two quadratics and two linears times
one quadratic survive. The \(f'\) term has degree at most two throughout.

For \(k=5\) compare triangles on a fixed pair of vertices with the third
vertex interchanged. For any two interchanged vertices \(i,j\) the three
differences \(X_{it}-X_{jt}\), \(t\notin\{i,j\}\), sum to zero in every pair.
They are all zero, so all edges equal \(-a/B_r\).
The left side of (9) becomes \(-30a^2/B_r\ne0\), a contradiction.

For a set \(W\) with no \(k\)-cube of nonzero steps, each
\(W\cap(W-d)\), \(d\ne0\), has no \((k-1)\)-cube. Start with size at most
one for \(k=1\); summing the intersection bounds gives
\(|W|(|W|-1)\ll_k |W-W|^{1+\alpha_{k-1}}\), hence the exponent
\(\alpha_k=1-2^{1-k}\). This proves (3) once the four-cube case is proved.

## 3. A small integral resultant and the four-cube

For \(k=4\), summing pairs of triangles in (8) and subtracting gives equal
opposite edges \(x=X_{12}=X_{34},\ y=X_{13}=X_{24},\ z=X_{14}=X_{23}\).
Equations (8) and (9) give
\[
               x+y+z=S_0\ne0,\qquad x^2+y^2+z^2=2S_0^2 .                 \tag{10}
\]
Let \(U_1=c_{12}c_{34},U_2=c_{13}c_{24},U_3=c_{14}c_{23}\). They are integers
of size \(O(H^2)\), congruent mod \(p\) to \(x^2,y^2,z^2\) times the same
nonzero \(\prod A_i\). Thus \(T=U_1+U_2+U_3\not\equiv0\bmod p\) and
\[
 P(U_1,U_2,U_3)=
 \prod_{\sigma,\tau=\pm1}
 \left(2(\sqrt{U_1}+\sigma\sqrt{U_2}+\tau\sqrt{U_3})^2-T\right)
                  \equiv 0\bmod p .                                      \tag{11}
\]
Sign invariance makes \(P\) an integer polynomial of degree four; square
roots in this argument can be taken in an algebraic closure. The entire
integer box across the dyadic primes contains \(n^{12(1-\beta)+o(1)}\)
triples. If \(\beta>12/13\), excluding every prime divisor in the window of
every **nonzero** \(P\) in this box costs only \(o(n^\beta/\log n)\) primes,
since the values have polynomial height. We are left with \(P=0\) over
the integers and \(T\ne0\).

Choose signs in characteristic zero giving a vanishing factor. Normalize the
three signed radicals by their nonzero sum. The resulting \(v_i\) have
rational squares \(2U_i/T\), sum one and sum of squares two. They cannot
all be rational: otherwise
\[
                   (3v_1-1)^2+3(v_2-v_3)^2=10 ,
\]
impossible since the valuation at 5 on the left is even whenever nonzero
(\(-3\) is nonsquare mod 5). Square roots belonging to distinct rational
squareclasses are linearly independent over \(\mathbb Q\) by the sign
characters of their multiquadratic field, including negative classes.
Therefore the only remaining possibility is that two irrational radicals
cancel and the third equals one. Their squares are \(1/2,1/2,1\) up to
order. This requires \((U_1,U_2,U_3)\) proportional to \((1,1,2)\).
Since \(p\nmid T\) the three entries are all nonzero mod \(p\), contradicting
their common squareclass whenever 2 is nonsquare. This proves the claim.

## 4. A separate real-progression test

Put \(t=t_0+di\) and take the actual indices \(i\in[1,L]\) giving the \(v\)
true hits, in a good residue. The weighted cubic Vinogradov bound
([Bourgain–Demeter–Guth, Theorem 4.1](https://arxiv.org/pdf/1512.01565),
dimension three, exponent 12, \(t_i=i/L\), indicator weights, then period
averaging on arbitrarily large balls) bounds the collision count of six-fold
moment triples \((\sum i,\sum i^2,\sum i^3)\) by \(n^{o(1)}v^6\).
Their support is therefore at least \(n^{-o(1)}v^6\).
For fixed first index sum, all six-score differences are divisible by
\(p^2\), giving at most \(|K|\) scores by comparison to one tuple.
For fixed first sum and score, divide the exact difference by \(p^2d^2\):
\[
          (3a(r+pt_0)+b)\Delta i^2+apd\,\Delta i^3=0.
\]
The first coefficient is a unit mod \(p\), even when \(p\mid d\).
Thus the second moment has \(O(1+L^2/p)\) possibilities and determines
the third exactly. This proves (4).

**Boundary.** The fifth-scale true example \(f=x^3,\ X=n[1,n]\) has
\(T_8\ge n^5/4\) by Cauchy and dilation. It need not obey (1); consecutive
roots in its raw \(p\)-classes can indeed produce long digit progressions.
The extra hypothesis is not dispensable. A sparse \(U\) of size
\(m^{1+o(1)}\) in this range of \(p\) need not have a five-cube by cardinality.
The next missing implication is a structural supplier, for instance one
forcing such a cube on one good monochromatic class using **the common**
\(K\) for all rows and not just its size. No supply, and in particular no
unrestricted fixed-power improvement over exponent six, is claimed.
