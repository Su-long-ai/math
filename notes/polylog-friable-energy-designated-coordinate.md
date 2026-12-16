# A prescribed nonzero coordinate for a bounded number of modular rows

16 December 2026 UTC. **An exact lift theorem, not the main bound.**
The [common binary-feature construction](polylog-friable-energy-common-feature-lift.md)
produces many nonzero matching images but does not prescribe a
nonzero constant coordinate. Here the constant coordinate is
nonzero, even for arbitrary modular tests. The trade-off is a
different regime: the original bank is fixed first, and a large
auxiliary exponent goes to infinity. No uniform angular contradiction
follows from these quantifiers.

## 1. A finite-bank theorem

Fix integers \(h\ge 9,\ r\ge1,\ n\ge30(r+1)\) and coprime pairs
\(\sqrt h\le x_i,y_i\le h\) with distinct products
\[
       \omega_1>\omega_2>\cdots>\omega_n,\qquad
                 \omega_i=x_i y_i.
\]
For large primitive sum rows one can keep at most one representative
of each swapped pair and then select any sufficiently large finite
bank. No smoothness is needed in this lemma.

Fix any \(\varepsilon>0\). There is an \(\eta>0\), depending only
on these data, such that for all sufficiently large integers \(k\)
and **any** array
\(F_{ji}\in\mathbb Z/h^{2k}\mathbb Z\), \(1\le j\le r\), the
following holds. Put \(X_i=x_i^k,\ Y_i=y_i^k,\ \Omega_i=X_iY_i\).
There are integers \(u_i,v_i\) satisfying
\[
 \begin{gathered}
  \sum_i (u_i/Y_i)^2+\sum_i(v_i/X_i)^2\le e^{-2\eta k},\\
  \sum_i (X_i u_i-Y_i v_i)F_{ji}=0\bmod h^{2k}
                                      \qquad(1\le j\le r),\\
  b_0=\sum_i X_i u_i=\sum_iY_i v_i,\qquad
            |b_0|\ge e^{-\varepsilon k}\omega_{21r+7}^k>0.   \tag{1}
 \end{gathered}
\]
In fact the modular tests agree **exactly** when their entries are
lifted to the least nonnegative representatives. The coefficient
budget is measured against the opposite weight at the same book,
so no isolated book can support a nonzero matching solution.

For comparison the direct norm estimate is
\(\sum_i(X_i|u_i|+Y_i|v_i|)\le\sqrt{2n}e^{-\eta k}\omega_1^k\).
The distinction between \(\omega_1\) and \(\omega_{21r+7}\)
matters, even on a bank of very close distinct books.

## 2. Height conventions and two elementary estimates

For a rational subspace \(W\subseteq\mathbb R^m\), set
\(H(W)=\operatorname{covol}(W\cap\mathbb Z^m)\) in its Euclidean
span, with \(H(0)=1\). Its value is the norm of the primitive
integer exterior product of any oriented lattice basis; in
particular \(H(W)\ge1\). Primitivity follows by extending a basis
of the saturated sublattice to a unimodular basis. Taking the
orthogonal complementary exterior product permutes the signed
coordinates, so \(H(W)=H(W^\perp)\). More generally for an
invertible positive diagonal \(D\),
\[
 \operatorname{covol}(D^{-1}(W^\perp\cap\mathbb Z^m))
     =(\det D)^{-1}\operatorname{covol}(D(W\cap\mathbb Z^m)).  \tag{2}
\]
Indeed the two corresponding minors use complementary products
of diagonal entries.

In a lattice of rank \(m\), greedily take the shortest vector
outside the span of the preceding vectors, of lengths
\(\lambda_1,\ldots,\lambda_m\). The covolume is between
\(c_m\prod\lambda_i\) and \(\prod\lambda_i\), with a positive
constant depending only on \(m\). The upper bound is Hadamard
on these vectors. For the lower bound use the orthonormal
basis adapted to their flag. A box with side lengths
\(\lambda_i/(2\sqrt m)\) injects modulo the lattice: if a
nonzero lattice difference has last nonzero coordinate \(j\),
its length is less than \(\lambda_j\), a contradiction. The
volume proves the bound. The same argument applies within
the span of any initial segment to its full induced lattice.

Consequently, if a sublattice is obtained by taking the span of
all vectors of length at most \(B\) and intersecting with the
original lattice, its covolume is at most \(C_m B^{-t}\) times
the original covolume for a rank drop \(t\). The first greedy
vectors reaching that span also have a normalized volume bounded
below by \(c_m\): divide their parallelepiped volume by the
product of their lengths and use the lower bound for the induced
lattice. Thus for every linear functional on this span at least
one normalized greedy vector has absolute evaluation at least
a constant times the norm of the functional. This follows by
bounding the smallest singular value using the determinant and
the upper bounds for the other singular values.

## 3. Stabilize before taking the weighted kernel

Let \(V_0\subseteq\mathbb Q^n\) be the row span of 1 and the \(r\)
chosen representatives. Its dimension is at most \(r+1\), and
\(H(V_0)\ll_n h^{2kr}\). Among rational subspaces containing
\(V_0\), choose \(V\) minimizing
\[
                      H(V) h^{k\dim V/2}.
\]
A minimum exists, since bounded integer exterior coordinates
give only finitely many rational subspaces. Write \(R=\dim V\).
Comparison with \(V_0\) gives, for large \(k\),
\[
 R\le 5r+2,\quad H(V)\ll_n h^{2kr},\qquad
 \frac{H(W)}{H(V)}\ge h^{-k(\dim W-R)/2}\quad(W\supseteq V).   \tag{3}
\]
This last estimate is the reason for enlargement. Large
individual digit heights do not need to be paid again each
time an extra direction is considered.

Use diagonal notation \(Xw=(X_i w_i)_i\) and similarly for \(Y\).
Set
\[
 S=\{(Xw,-Yw):w\in V\},\qquad
 D=\operatorname{diag}(Y_1,\ldots,Y_n,X_1,\ldots,X_n).
\]
Take all integer pairs \(a=(u,v)\) in \(S^\perp\) with
\(\|D^{-1}a\|_2\le B=e^{-\eta k}\). Let \(U\) be their span
and \(Q=U^\perp\supseteq S\); put \(t=\dim Q-R\). We will
choose \(\eta\) sufficiently small, independently of \(k\) and
of the modular array. A first bound is
\[
                           t\le21r+6.                        \tag{4}
\]
Indeed \(H(S^\perp)=H(S)\le(\sqrt2 h^k)^R H(V)\). All short
**unscaled** vectors in the kernel of length at most
\(h^{k/2}e^{-\eta k}\) belong to \(U\). At least \(t\) of the
unscaled greedy lengths exceed that threshold and all the
others are at least one. Section 2 therefore gives
\[
          (h^{k/2}e^{-\eta k})^t\ll_n h^{(R+2r)k}.
\]
With \(\eta<(\log h)/12\), for large \(k\) we have
\(t\le3(R+2r)\), giving (4).

## 4. The paired projection and its height

Write \(H_D(W)=\operatorname{covol}(D(W\cap\mathbb Z^{2n}))\)
for subspaces in the doubled space. Applying the rank-drop
bound in Section 2 to the lattice
\(D^{-1}(S^\perp\cap\mathbb Z^{2n})\), and using (2), gives
\[
                         H_D(Q)/H_D(S)\ll_n B^{-t}.           \tag{5}
\]
Consider the linear map
\[
             T(a,b)=Ya+Xb,\qquad E=TQ,\qquad d=\dim E.
\]
The kernel of \(T\) in \(Q\) is of the form
\(\{(Xw,-Yw):w\in W\}\), \(W\supseteq V\); write
\(t_0=\dim W-R\), so \(d+t_0=t\). Coprimality ensures that
integer points in this kernel correspond **exactly** to
\(w\in W\cap\mathbb Z^n\). The same holds for \(S\).

On scaled vectors the map \(TD^{-1}\) is just addition of the
two halves, of norm \(\sqrt2\). The image of the integer
lattice under \(T\) is a rank-\(d\) sublattice of
\(E\cap\mathbb Z^n\). Extending a lattice basis of the kernel
by lifts of an image basis, the orthogonal projected volume of
these lifts is at least \(2^{-d/2} H(E)\). On the kernel the
scaled map from \(w\) is \(w\mapsto(\Omega w,-\Omega w)\)
with minimum singular value at least \(\sqrt2 h^k\).
For \(V\subseteq W\) the ratio of the volume expansions on
\(W\) and \(V\) is thus at least
\((\sqrt2 h^k)^{t_0}\): each added orthogonal direction has
distance from the previous image at least the minimum
singular value. We obtain
\[
    \frac{H_D(Q)}{H_D(S)}
      \ge 2^{-d/2}H(E)(\sqrt2 h^k)^{t_0}\frac{H(W)}{H(V)}
      \ge 2^{-d/2}H(E)h^{kt_0/2}.                             \tag{6}
\]
Choose \(2n\eta<(\log h)/2\). Equations (5) and (6) force
\(t_0=0\) for large \(k\), hence
\[
                   d=t\le21r+6,\qquad H(E)\ll_n e^{\eta dk}.  \tag{7}
\]

## 5. Force a nonzero constant coordinate

Set \(\Delta=\min_{i<n}\log(\omega_i/\omega_{i+1})>0\).
Also choose \(2n\eta<\min(\Delta/2,\varepsilon/2)\).
Among the first \(d+1\) coordinate positions there is a
nonzero integer relation \(a\) vanishing on \(E\), supported
there, with \(\|a\|_\infty\le H(E)\). Here is the minor
argument even if the first \(d+1\) columns have deficient
rank. Take a maximal independent subset of them on a basis
matrix for \(E\), complete it to \(d\) independent columns
using other positions, and express one remaining column of
the initial set in this basis. The added positions have zero
coefficient; clearing by the basis determinant gives signed
maximal minors of a primitive lattice basis. For \(d=0\) take
the first coordinate vector.

The first nonzero term of
\(\sum_i a_i\Omega_i\) dominates all later terms combined:
their ratio to its absolute value is at most
\(nH(E)e^{-k\Delta}=o(1)\). In particular
\[
 \operatorname{dist}(\Omega,E)\ge
    \frac{|\sum_i a_i\Omega_i|}{\|a\|_2}
       \gg_n \omega_{21r+7}^k e^{-\eta d k}.                  \tag{8}
\]
On \(D^{-1}U\) the constant-coordinate functional is the
restriction of \((\Omega,0)\). Its norm is the distance of
\((\Omega,0)\) from \(DQ\), at least
\(2^{-1/2}\operatorname{dist}(\Omega,E)\) by addition of
the halves. The greedy vector estimate in Section 2 gives
a nonzero short integer pair with normalized evaluation at
least a constant times this distance. Multiply that pair by
an integer so that its scaled length is in \([B/2,B]\).
Using (7)–(8) proves (1), absorbing constants by the strict
choice of \(\eta\). All size thresholds here are uniform in
the representatives \(F_{ji}\).

## 6. What a single test does and does not supply

For \(x_i+y_i=h\) put \(\lambda_i=-x_i/y_i\) and use just
one test
\[
          F_i=\sum_{q=-k}^{-1}(-1)^q
               \binom{2k}{k+q}\lambda_i^q\bmod h^{2k}.
\]
It is defined since \(x_i,y_i\) are units at \(h\). Write
\(L_-(Z)\) for the displayed Laurent polynomial and \(L_+(Z)\)
for the corresponding part with \(0\le q\le k\).
Their sum is \((-1)^k Z^{-k}(1-Z)^{2k}\). Consequently
\[
       \sum_i \big(X_i u_i L_-(\lambda_i)
                   +Y_i v_i L_+(\lambda_i)\big)=0 .         \tag{9}
\]
Indeed (1) gives divisibility by \(h^{2k}\) after replacing
\(X_i u_i\) by \(Y_i v_i\) in the negative half. Each summand
before replacement is integral. Its absolute value is at most
\(B X_iY_i(L_-+L_+)(\lambda_i)=B h^{2k}\), using positivity
of every term of the two polynomials on the negative real axis.
For fixed \(n\) we have \(nB<1\) eventually.

Thus a short solution with \(b_0\ne0\) survives even a test
giving the exact weighted identity (9). With any fixed number
of polynomially weighted versions one similarly gets the
corresponding identities for large \(k\): a weight \(q^j\)
loses at most \(j\) powers of \(h\) and costs \(k^j\) in size.
However the angle in the [binary feature theorem](polylog-friable-energy-common-feature-lift.md#5-two-half-windows-and-a-sign-polynomial)
uses a growing number of identities, and its Taylor estimate
also requires a joint relation between clump width, \(h\) and
\(k\). Here \(h\) is fixed first, and \(\eta\) may be much smaller
than the relative spread of the original products. In particular
(1) does not give a sufficiently strong lower bound on
\(|b_0|/\sum_i (X_i|u_i|+Y_i|v_i|)\) to contradict that estimate.
The energy question remains open.

[Exact finite replay](../experiments/polylog_friable_designated_coordinate.py)
checks paired covolume identities, the dominant-term estimate,
a short designated-coordinate example, and the two half-windows.
