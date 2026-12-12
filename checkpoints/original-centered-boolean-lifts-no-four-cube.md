# Centered Boolean lifting excludes four-cubes for every good prime above the 8/9 threshold

**PROVED conditional obstruction.** In [the second-digit setup](original-rigid-second-digit-lifts-and-cube-exclusion.md),
improve the four-cube assertion to **all good primes** \(p\asymp n^\beta,\ \beta>8/9\),
irrespective of the squareclass of 2 and without dropping extra primes for a
resultant. Here a good prime and class are ones with (2) there, \(p>5\),
\(p\nmid a\), \(3ar+b\ne0\bmod p\). In particular in each monochromatic
row \(U\), every \(W\subset U\) satisfies \(|W|\ll |W-W|^{7/8}\).
This does not show that arbitrary sparse rows contain such cubes.

## 1. Centering gains a full extra digit

Suppose there is a four-dimensional additive cube with all steps nonzero.
Use \(\{-1,1\}\) variables \(z_i\) instead of \(\{0,1\}\), and arithmetically
depress the true cubic by writing the actual root with its fixed shift:
\[
 x+b/(3a)=C+p\sum_i A_i z_i+p^2\sum_{i<j} B_{ij} z_i z_j .                 \tag{1}
\]
By [the face argument](original-rigid-second-digit-lifts-and-cube-exclusion.md#2-the-cubic-cannot-be-quadratic-on-a-lifted-five-cube)
both (1) and its **cube** have Fourier degree at most two, since the
remaining terms of \(f\) are affine in (1). Each \(A_i\) is a unit at \(p\)
(half the corresponding step mod \(p\)); \(C\equiv r+b/(3a)\) is a unit too.
The \(4B_{ij}\) are integers of size \(O(H)\), \(H=1+M/p^2\). All rational
denominators here are prime to \(p\).

Read the triple coefficients of the cube of (1) divided by \(6p^3\), and
the fourth coefficient divided by \(6p^4\). Now \(z_i^2=1\): by **parity**
the next terms have factors \(p^2\), not merely \(p\). With
\(X_{ij}=B_{ij}/(A_iA_j)\) this gives modulo \(p^2\)
\[
 X_{ij}+X_{ik}+X_{jk}=-1/C,\qquad
 C\!\!\sum_{\{ij,kl\}\, \mathrm{matching}}X_{ij}X_{kl}+
          \sum_{i<j}X_{ij}=0 .
\]
Thus opposite edges agree, and the three values \(x_1,x_2,x_3\) satisfy
\(\sum x_i=-1/C,\ \sum x_i^2=2/C^2\) modulo \(p^2\).
Write \(U_1=16B_{12}B_{34},\,U_2=16B_{13}B_{24},\,U_3=16B_{14}B_{23}\).
These integers equal \(16(\prod A_i)x_j^2\) modulo \(p^2\), with a common
factor. The symmetric sign product
\[
 P(U)=\prod_{\sigma,\tau=\pm1}
  \left(2(\sqrt{U_1}+\sigma\sqrt{U_2}+\tau\sqrt{U_3})^2-\sum U_i\right)
\]
is an integer homogeneous polynomial of degree four. Substituting the squares
\(x_i^2\) shows \(p^2\mid P(U)\) by homogeneity and the all-positive factor.
But \(|P(U)|\ll H^8=o(p^2)\) for \(\beta>8/9\), so \(P(U)=0\) integrally.

Since \(\sum U_i\) is a unit, the [characteristic-zero argument in §3](original-rigid-second-digit-lifts-and-cube-exclusion.md#3-a-small-integral-resultant-and-the-four-cube)
gives \(U_1=U_2=U_3/2\ne0\) after permuting the indices. Briefly, the
three normalized signed radicals have rational squares summing to two and
sum one. The rational case is impossible by the even 5-valuation of the
nonzero form \(v^2+3w^2\), which would have to take value 10. Independence
of distinct radical squareclasses then makes two irrational radicals cancel,
leaving squares \(1/2,1/2,1\). All \(B_{ij}\) are now units. Modulo \(p\),
\(x_2=-x_1\): the other sign and \(x_3^2=2x_1^2\) would force
\(x_3=-x_1\), impossible. In particular \(d=x_3/x_1\bmod p\) is a square
root of 2. It remains to exclude precisely this split case.

## 2. The next obstruction is in the common direction

Work modulo \(p^4\), lift \(d^2=2\) one digit at a time (\(2d\) is a unit)
and set, symmetrically with zero diagonal,
\[
  \omega_{12}=\omega_{34}=1,\qquad \omega_{13}=\omega_{24}=-1,\qquad
  \omega_{14}=\omega_{23}=d.
\]
All opposite-edge products of \(D_{ij}=B_{ij}/\omega_{ij}\) agree
**exactly** in this ring. Write \(D_{ij}=w_i w_j\) with units \(w_i\):
adjoin \(w_1\) satisfying the monic relation \(w_1^2=D_{12}D_{13}/D_{23}\)
and put \(w_i=D_{1i}/w_1\) for \(i>1\). The extension is free with basis
\(1,w_1\), so equalities back in the base ring are preserved.

Set \(v_i=A_i/w_i\), \(t_i=p^2 w_i^2\). Since \(X_{ij}/\omega_{ij}\) is
constant mod \(p\), the \(v_i\) all agree modulo \(p\).
With \(u=\tfrac14\sum v_i\), a unit, the four triple equations and one
fourth equation, **including** the \(p^2\) corrections, become
\[
 \begin{split}
 0=F_l={}&\prod_{i\ne l}v_i+4t_l v_l+
    \sum_{i\ne l}\left(C\omega_{li}
                -\frac d{\omega_{li}}(t_i+t_l)\right)v_i ,
                         \qquad 1\le l\le4,\\
 0={}&4C+\sum_{i<j}\omega_{ij}v_i v_j-d\sum_i t_i.                    \tag{2}
 \end{split}
\]
Indeed in \(3LQ^2\) for \(L=\sum A_i z_i,\ Q=\sum B_{ij}z_i z_j\),
the term \(A_l z_l\) for the triple missing \(l\) needs two disjoint
edges, with weight sum \(1+1+2=4\). For \(A_i z_i,\ i\ne l\), the two
edges share center \(i\) or \(l\); their weights multiply to
\(-d/\omega_{li}\). In \(Q^3\) a full parity set requires a three-edge
star with weight \(-d\). These are all the correction terms after division
by \(6p^3\prod_{i\ne l}w_i\) or \(6p^4\prod_i w_i\), using the exact
rational equations before reduction.

Substitute \(C\) from the last line into all \(F_l\). At \(t=0\) and
\(v=u{\bf1}\) the resulting vector vanishes. Its Jacobian in \(v\) there is
\[
                    u^2\left(\tfrac12 J-I-\Omega/d\right),            \tag{3}
\]
where \(J\) is all ones and \(\Omega=(\omega_{ij})\).
To verify (3), \(C=-u^2/d\) and \(\partial C/\partial v_i=-du/4\);
each row sum of \(\Omega\) is \(d\).
The constant direction has eigenvalue zero. On the three sum-zero
Hadamard vectors \((1,1,-1,-1),(1,-1,1,-1),(1,-1,-1,1)\), the
eigenvalues after removing \(u^2\) are \(-d,d,-2\), all units.
Since \(v-u{\bf1}\equiv0\bmod p\), \(\sum(v_i-u)=0\) and \(t_i\equiv0\bmod p^2\),
Taylor expansion of (2) modulo \(p^2\) forces \(v-u{\bf1}\equiv0\bmod p^2\).

Sum the four equations modulo \(p^4\). The linear part (3) has zero column
sums. Quadratic errors in \(v-u{\bf1}\) and products of those differences
with the \(t_i\) vanish. At \(v=u{\bf1}\), direct substitution gives
\[
 F_l=u\left(3t_l+\tfrac12\sum_i t_i-
                         \sum_{i\ne l}\frac d{\omega_{li}}t_i\right).
\]
Hence \(0=\sum F_l=4u\sum t_i\bmod p^4\), forcing
\(\sum w_i^2\equiv0\bmod p^2\).

## 3. Small rational numbers cannot pay the last obstruction

For any distinct \(i,j,k\),
\[
      d\,w_i^2=-\omega_{jk}^2 B_{ij}B_{ik}/B_{jk}=:q_i .
\]
The right side is an ordinary rational with numerator \(O(H^2)\) and
denominator \(O(H)\) prime to \(p\) (use \(\omega_{jk}^2\in\{1,2\}\)).
Use \(d=\sqrt2\) over the reals in the same opposite-product identities:
the \(q_i\) obey \(q_i q_j=2(B_{ij}/\omega_{ij})^2>0\). This identity is
rational, requiring no real choice of \(w_i\). Thus the \(q_i\) are nonzero
of one sign. But their sum vanishes modulo \(p^2\), and after a common
denominator it has a nonzero numerator \(O(H^5)=o(p^2)\), impossible.

This closes the split-prime exception for the stated range. The hypothesis
forcing the two exact lifts remains the critical near-sixth low-fold model;
the unrestricted fifth-scale theorem is **open**.
