# Mixed chord labels: rectangles at fifth scale and a fourth-scale cone

**Proved estimates, not the scalar eighth-moment conjecture.** No
bounded-lift hypothesis is used. All oscillation in the first variable
is over the *integers*, not a finite-field surrogate.

Write \(X=3a A+b\) for the depressed raw coordinates of a fixed cubic
\(f(t)=at^3+bt^2+ct+d\), and \(g(x)=x^3+\kappa x\) with
\(\kappa=3(3ac-b^2)\). Then \(g(3at+b)=27a^2 f(t)+\mathrm{const}\).
Write \(n=|X|,\ T=\int|\sum_{x\in X}e(\theta g(x))|^8\,d\theta\).
We suppress \(L=M^{o(1)}\) (also fixed constants and logarithms) with
\(\lesssim\); when discussing typical primes assume \(M\le n^{O(1)}\).
For every **nonzero** difference \(D\), the number of pairs with
\(g(y)-g(z)=D\) is \(\lesssim 1\): the gap divides \(D\) and gives
a nonconstant quadratic. The zero fibre costs at most \(3n\).

## 1. A mixed pair, without independence or a cap

Give each pair \(x,y\) any label \(P(x,y)\) in a discrete abelian
group (only finitely generated groups are needed). Give it any weight
\(|w_{xy}|\le1\). With Haar probability on the real circle and
the dual label group define
\[
 H_x=\sum_{y\in X}w_{xy}e(-\theta g(y))v(P(x,y)),\qquad
 G_S=\sum_{x\in S}e(\theta g(x))H_x.
\]
For \(S\subset X\) of size \(m\) set
\[
 R_S=\#\{x,x'\in S,\ y,z\in X:
 P(x,y)-P(x,z)=P(x',y)-P(x',z)\}.
\]
Then
\[
 \boxed{\quad \|G_S\|_2^2\lesssim mn,\qquad
 \|G_S\|_4^4\lesssim m^3n^2+m^2R_S.\quad}                         \tag{1}
\]
The \(L^2\) count fixes the two sources first; nonzero score
differences cost \(\lesssim m^2\), zero ones \(O(mn)\).
For the second assertion put \(Y_S=\sum_{x\in S}|H_x|^2\).
Its terms with \(g(y)=g(z)\) cost \(O(mn)\) pointwise. Call the
remainder \(E_S\). Orthogonality and Cauchy over the at most \(L\)
ordered pairs with each fixed nonzero integer difference give
\[
 \|E_S\|_2^2\lesssim
 \sum_{y,z}\sum_\xi
 \#\{x\in S:P(x,y)-P(x,z)=\xi\}^2=R_S.
\]
Now \(|G_S|^2\le mY_S\); multiply by \(|G_S|^2\), integrate and
absorb \(m\sqrt{L R_S}\|G_S\|_4^2\). This also works if either
score sign is reversed.

Use a field \(F=\mathbb Q\) or \(\mathbb F_p\) as additive label
group (in characteristic zero one can clear all the denominators).
Write \(Z(S)=\#\{x,x'\in S:x=x'\text{ in }F\}\). If \(P_x(Y)\)
has bounded degree \(d\) and its vector of nonconstant coefficients
takes each value on at most \(C\) distinct raw source **residues**,
then
\[
 R_S\le C n^2 Z(S)+d m^2 Z(X).                                    \tag{2}
\]
Indeed pairs with identical coefficient vectors cost at most \(C Z(S)\)
by grouping source multiplicities and Cauchy (or summing the squared
per-vector masses). For any other source pair the difference polynomial
is nonconstant and has at most \(d\) preimages per value, so its
collision count on the target is at most \(d Z(X)\).
In particular a bivariate polynomial of fixed degree with at least
one genuinely mixed monomial satisfies this criterion: choose a
nonconstant coefficient polynomial in the source. Even arbitrary
univariate terms are harmless if the criterion still holds.

For primes \(p\asymp n\), \(Z(X)\lesssim n\) outside a vanishing
fraction, by averaging the divisors of each nonzero raw difference.
The property is uniform over *all* the chosen polynomials in that
field. Thus (1) yields \(\|G_X\|_4^4\lesssim n^5\). Four possibly
different such mixed pair labels required to add to a specified value,
together with the true cubic balance, cost \(\lesssim n^5\) by
Hölder. No restrictions on permutation degeneracies are required.

For the actual chord use
\[
 h=g(x)-g(y),\quad A=(3x^2+\kappa)(y-x),\quad B=(y-x)^3,\quad
 P_\lambda=A-\lambda B,\qquad P_\infty=B.
\]
Over either field of characteristic different from 2 and 3 the
criterion even holds for a separately chosen finite or infinite
\(\lambda=\lambda(x)\) **in each individual pair**. In the finite case
the quadratic and linear coefficients of \(P_\lambda\) are
\(3\lambda x,\ 3(1-\lambda)x^2+\kappa\). Given these, say \(3s,3t+\kappa\),
one has \(x^2-sx-t=0\). The coefficient of \(y^2\) for infinity is
\(-3x\), which adds at most one residue. This local choice is not the
same as changing a *common* direction on four pairs after seeing a source.

## 2. The joint label is genuinely smaller over the integers

Set \(u=x-y\). The triple \((h,A,B)\) is a nonsingular linear
transformation of
\[
        (u^3,\ u^2 y,\ u(y^2+\kappa/3))
\]
with rows \((1,3,3),(-3,-6,-3),(-1,0,0)\). For the full chord sum
using both labels \(A,B\) simultaneously and unit weights we have
\[
 I_{\mathbb Z}:=\#\left\{\sum_{i=1}^4\epsilon_i(h_i,A_i,B_i)=0\right\}
                  \lesssim n^4,\qquad \epsilon=(1,1,-1,-1).        \tag{3}
\]
The diagonal chords \(u=0\) make a constant \(n\) in this exponential
sum; remove them by the \(L^4\) triangle inequality. For nonzero
\(u_i\), set \(m_u=\#\{(x,y):x-y=u\}\), \(r_i=y_i/u_i\),
\(w_i=\epsilon_i u_i^3\). The three tests become
\[
 \sum w_i=0,\quad \sum w_i r_i=0,\quad
 \sum w_i r_i^2=-(\kappa/3)\sum\epsilon_i u_i.
\]
For fixed gaps prescribe two of the base points, initially those of
smallest multiplicities. If the two remaining weights have nonzero
sum, the last two equations determine their base points in at most
two ways: elimination produces a quadratic with leading coefficient
\(w_j(w_j+w_k)/w_k\) in \(r_j\). If that sum vanishes, the four
weights split into two cancelling pairs. Prescribe one from each,
leaving either the two positive or the two negative weights unknown.
The two products of prescribed multiplicities are complementary;
choose the smaller of them. The cost in both cases
is at most \(2\prod_i\sqrt{m_{u_i}}\). Finally the weighted fourth
moment on \(u^3\) with coefficients \(\sqrt{m_u}\) is
\(\lesssim(\sum m_u)^2\le n^4\): the zero difference contributes
at most this square, and every nonzero cube difference has subpower
multiplicity, so Cauchy suffices. This proves (3), including
\(\kappa\ne0\), negative gaps, and repeated roots. The argument in fact gives
\(\|G_{{\rm joint},S}\|_4^4\lesssim (|S|n)^2\)
for a single-source subset \(S\): count the oriented gaps from
\(S\times X\), use the same complementary-product choice without
assuming symmetry, and bound the diagonal term by \(|S|\).
The diagonal
pairings show the fourth scale cannot be lowered in general.

For \(I_p\), keep \(h\) an **exact integer** test but reduce both
other coordinates mod \(p\). The three equalities now give
\[
 I_p\lesssim n^4+T/n                                                     \tag{4}
\]
on all but a vanishing fraction of primes \(p\asymp n\).
Indeed the unrestricted \(h\) equality counts \(T\) (swap the two
endpoints on the last two pairs). Each record missing (3) leaves
some nonzero integer of size \(O_f(M^3+1)\) divisible by \(p\);
the prime average pays one factor \(1/n\), **not two**.
All typicality statements here and in (2) are simultaneous by
Markov, with logarithmic slack.

For any menu \(\Lambda\) of \(k\) distinct projective directions let
\(G_\lambda=G_X\) for \(P_\lambda\). By positivity one may drop
bounded weights in the following estimates. A record satisfying the
true \(h\) balance but not the two simultaneous label tests lies in
at most one direction; hence
\[
 \boxed{\ \sum_{\lambda\in\Lambda}\|G_\lambda\|_4^4
        \le T+(k-1)I_F\ \lesssim\ T+kn^4.\ }                         \tag{5}
\]
Here \(k\ge1\), \(I_F=I_{\mathbb Z}\) or \(I_p\); in the latter case
\(k\le p+1\). The estimate applies even to a menu chosen after seeing
\(p\), since the exceptional primes depend on the original input only.
The same proof pays \(\min(kn^5,T+kn^4)\), with the harmless
factor understood, using (1). These are fourth **norms** with
two conjugates. They bound the all-plus chord problem by Hölder;
one does not equate a reversed chord label with its negative.

## 3. Restricted two-source versions

For \(S\subset X^2\), \(m=|S|\), put
\[
  K_{\lambda,S}=\sum_{(x,z)\in S}
           e(\theta(g(x)+g(z)))H_{x,\lambda} H_{z,\lambda}.
\]
For a fixed projective direction, even at a typical prime, we have
\[
                   \|K_{\lambda,S}\|_2^2\lesssim n^3 m .               \tag{6}
\]
In fact let \(S_x=\{z:(x,z)\in S\}\), \(m_x=|S_x|\).
Cauchy gives \(|K|^2\le Y_X D\) with
\(D=\sum_x |G_{\lambda,S_x}|^2\). By (1)–(2),
\[
 \int D\lesssim nm,\quad
 \|D\|_2\lesssim \sum_x
 (n m_x^{3/2}+ m_x^2 \sqrt{Z(X)}+n m_x\sqrt{Z(S_x)})
 \lesssim n^{3/2}m .
\]
As \(Y_X=O(n^2)+E_X\), \(\|E_X\|_2\lesssim n^{3/2}\),
integration proves (6). In particular this does not require a
pointwise prime-field operator norm, discarding the zero frequency,
or bounding the maximum raw multiplicity.

There is a sharper version of (3) for **both true labels**:
\[
  \|K_{{\rm joint},S}\|_2^2\lesssim n^2 m                               \tag{7}
\]
for \(X=3aA+b\) as above. Here the sum uses \((A,B)\) rather than a
chosen projection. The argument uses that there are only \(O_f(1)\)
source pairs \(x+z=0\) in this particular \(X^2\).

* With neither chord zero, fix the first record, having gaps \(u,v\).
  If \(u^3+v^3\ne0\), the second record has subpower choices of its
  two gaps by factoring a nonzero sum of cubes. As in §2, their bases
  are determined in at most two ways. There are at most \(mn^2\)
  first records.
* When \(u^3+v^3=0\), \(v=-u\). For source pair \(x,z\) and target
  pair \(y,w\), the last two readings in the transformed coordinates
  equal \(u^2(x+z)\) and \(u(x+z)(y-w)\). If \(x+z\ne0\), a divisor
  fixes \(u\) up to subpower choices, then both targets follow.
  If \(x+z=0\), there are \(O_f(n)\) such records in total, which
  cost \(O_f(n^2)\) when squared.
* A record with exactly one zero chord has at most \(2n\) copies
  with exactly one zero chord, since the other chord is read
  injectively. There are at most \(2mn\) of them. Two zero chords
  contribute \(m^2\le n^2m\).

Use the triangle inequality across the cases (or take \(S\) empty
separately). For the unrestricted signed alphabet with many opposite
sources one should retain the extra
\(n^2\#\{(x,z)\in S:x+z=0\}^2\) here; (3) has no such issue.
The improvement (7) does **not** apply to (6) with one of the two
labels discarded.
