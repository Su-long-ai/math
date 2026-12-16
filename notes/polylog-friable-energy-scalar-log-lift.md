# A one-parameter reciprocal lift and a determinant with automatic nonvanishing

16 December 2026 UTC. **A necessary sparsity statement on the
actual hot row, not a bound on the number of books.** In contrast
with the [profile lift](polylog-friable-energy-reciprocal-plane.md),
the auxiliary parameter here is a single integer for each book.
The two poles supply an unconditional rank gain; no generic-position
assumption on those integers is made. A second, multiplicative
test below gives a **fixed-power interval exclusion** for all
unit-affine changes of the scalar addresses.

Let \(h\ge 3\), and let \(x_i+y_i=h\) be distinct positive
integer books with \((x_i,y_i)=1\). Write \(L=\log h\), and
\[
       M_x=\operatorname{lcm}_i x_i,\quad M_y=\operatorname{lcm}_i y_i,
       \qquad W=\max(1,\log_h M_x,\log_h M_y).
\]
These may refer to a selected subset. Congruences of rationals
use denominators coprime to \(h\). Take integers \(R,J\ge1\),
and \(D=2(R+J)\).

## 1. Scalar coordinates including the prime 2

Set \(z_i=-y_i/x_i=1-h/x_i\). Use
\[
 (d,\eta)=
 \begin{cases}
 (2,1+h)&h\equiv2\pmod4,\\
 (1,1)&\text{otherwise}.
 \end{cases}
 \qquad t_i=\frac{1-\eta z_i}{dh}.
\]
Then \(t_i\) is integral at every prime of \(h\). In the
exceptional case this follows from
\(t_i=(1+h-x_i)/(2x_i)\) and \(x_i\) odd. In all cases
\(v_2(dh)\ge2\) if \(2\mid h\).
Define the **integer address modulo \(h^R\)**
\[
     U_i=\sum_{j=1}^{D}\frac{(dh)^{j-1}}j\,t_i^j
                \pmod {h^R}.                                  \tag{1}
\]
For any integers \(a,b\) with \((a,h)=1\), choose any integer
representatives \(u_i\equiv a U_i+b\bmod h^R\). For **both**
shores and each \(1\le l\le J\), there are polynomials of degree
at most \(D\), with coefficients integral at the primes of \(h\),
whose evaluations at \(u_i\) are respectively
\[
                         1/x_i^l,\quad 1/y_i^l\pmod {h^R}.     \tag{2}
\]
In particular the \(u_i\)'s are distinct even modulo \(h\):
at \(l=1\), equality would give equal inverses of two distinct
integers between 1 and \(h-1\).

Here is a direct series verification. For \(p\mid h\) put
\(v=v_p(h)\). Then
\[
              v_p(dh)-1/(p-1)\ge v/2 .
\]
Use \(v_p(j!)\le (j-1)/(p-1)\), from the base-\(p\) digit
sum formula, and \(v_p(j)\le v_p(j!)\). Each coefficient at
degree \(j\ge1\) in the log series (1) has valuation at least
\((j-1)v/2\). Consequently the omitted terms are zero modulo
\(h^R\). The formal identities for exponential and logarithm
give
\[
             \exp(-dhU_i)=\eta z_i,\qquad
             \exp(dhU_i)=(\eta z_i)^{-1}
                   \pmod {h^{R+1}} .
\]
They can be used prime by prime: the series converge since
the displayed valuation bounds tend to infinity, and changing
\(U_i\) by a multiple of \(h^R\) changes the exponential by
a multiple of \(h^{R+1}\). Equivalently work with finite
truncations at increasing \(p\)-adic precision. Thus the two
power series
\[
       P(V)=\frac{1-\eta^{-1}\exp(-dhV)}h,\qquad
       Q(V)=\frac{1-\eta\exp(dhV)}h
\]
give the two inverses modulo \(h^R\); use
\(z_i^{-1}=1-h/y_i\). Their constant coefficients are integral
at the required primes. The degree-\(j\) coefficients for
\(j\ge1\) have valuation at least \((j-1)v/2\).
In either \(l\)-th power the degree-\(j\) coefficient has
valuation at least \((j-l)v/2\). Truncate to degree \(D\)
and substitute \(V=(u-b)/a\). This proves (2). In particular
one must not take the uncorrected exponential of a logarithm
of a \(2\)-adic unit in the wrong sign class.

## 2. The two-pole rank lemma

Let \(V_D\) be the rational span of the evaluation columns
\(1,u,\ldots,u^D\), on more than \(2DJ\) of the books. Then
at least one of the following **entire** families is independent
modulo \(V_D\):
\[
                 (x^{-l})_{l=1}^J,\qquad (y^{-l})_{l=1}^J .     \tag{3}
\]
This part does not require any congruence. If both fail, there
are nonconstant polynomials \(A,B\) of degree at most \(J\)
with zero constant term, and polynomials \(P_0,Q_0\) of degree
at most \(D\), such that
\[
        P_0(u_i)=A(1/x_i),\qquad Q_0(u_i)=B(1/(h-x_i)).
\]
Neither \(P_0\) nor \(Q_0\) is constant since there are more
than \(J\) distinct \(x_i\)'s. Clear denominators in
\[
        P_0(U)-A(1/X),\qquad Q_0(U)-B(1/(h-X))
\]
by powers of \(X\) and \(h-X\), respectively. Their resultant
in \(U\) has degree in \(X\) at most \(2DJ\), by the
Sylvester determinant. It is not identically zero. For small
positive \(X\) any complex root of the first equation must go
to infinity in absolute value, whereas all roots of the
second stay bounded. Each \(X=x_i\) is a root of the
resultant, a contradiction. This proves (3) without assuming
one specific shore always works.

## 3. An actual interval bound, uniform over unit rescalings

For a family as in §2 put \(n=D+1+J\), and suppose all the
integer representatives \(u_i\) lie in one interval of length
\(H\ge1\). Then, for one \(M\in\{M_x,M_y\}\),
\[
 \boxed{\displaystyle
     h^{RJ}\le n!\,H^{D(D+1)/2} M^{J(J+1)/2}.}                  \tag{4}
\]
Indeed choose the shore from (3), denoting its denominator
by \(v_i\), and an invertible \(n\)-row minor of
\[
        [\,1,u,\ldots,u^D\mid M/v,\ (M/v)^2,\ldots,(M/v)^J\,].
\]
Its determinant is a nonzero integer. By subtracting the
columns from (2), multiplied by \(M^l\), each of the last
\(J\) columns is divisible by \(h^R\) at every relevant prime.
This proves the lower bound. Translate \(u\) by the least
chosen representative; the column change has determinant 1.
The elementary determinant expansion now gives (4). In fact
\(M\) on the right can be divided by \(\min_i v_i\).
Neither a sign choice nor a repeated-root issue is hidden in
the determinant.

In particular let all prime factors of \(x_i y_i\) be at
most \(C L^{3/2}\), where \(C\) is fixed. To use
\(W=O_C(\sqrt L)\) we impose the actual private-row hypothesis:
the books have fixed common factors times squarefree variables
on the two palettes. Then the log lcm on either shore is at
most \(L+\sum_{p\le C L^{3/2}}\log p\ll_C L^{3/2}\).
It would not be valid to use the squarefree estimate on an
arbitrary collection of unrestricted prime powers. Fix
\(W_0=C_1\sqrt L\) dominating \(W\), \(J=1\) and
\(R=\lceil2W_0\rceil\). Equation (4) gives
\[
                        \log H\gg_{C_1}\sqrt L
\]
as soon as more than \(2D\) addresses are in the interval.
Thus **every cyclic interval** of length
\(\exp(c\sqrt L)\) in \(\mathbb Z/h^R\mathbb Z\) contains
at most \(2D=O_C(\sqrt L)\) addresses after **any** common
invertible affine change, for a suitable \(c>0\).
The same statement holds with a smaller uniform lcm budget:
if \(W_0\ge1\) and \(W_0=O(\sqrt L)\), the corresponding
log-width is \(\gg L/W_0\). The lift depth here depends on
that budget.

A second consequence uses the original lattice of integer
moment relations. For any \(c_i\in\mathbb Z\) with
\(\sum_i c_i u_i^j=0\) for \(0\le j\le D\), (2) forces
\(\sum c_i/v_i^l=0\) exactly on both shores if
\[
                   \|c\|_1\max(M_x,M_y)^J<h^R .
\]
But (3) shows that the rational span of all such short
relations misses at least \(J\) dimensions of the full
rational moment kernel. In particular there really are
long directions, not just an inability to find a short
certificate by one construction.

## 4. Stronger: exclude intervals as large as a fixed power of the sum

Suppose now \(h\) is sufficiently large and
\(R\ge \max(512,8W)\). Keep exactly the full addresses (1)
and any unit-affine rescaling modulo \(h^R\), with the depth
in (1) unchanged (extra terms in that series are immaterial).
We claim
\[
 \boxed{\displaystyle
  \text{Any cyclic interval of length }h^{1/8}
       \text{ contains fewer than } 3R
       \text{ of the transformed addresses}.}                  \tag{5}
\]
In particular \(R=O(\sqrt L)\) suffices in the private-row
case above. The univariate rank argument with just the powers
of the reciprocals gave a much shorter interval.

Assume there are \(3R\) such books and take actual integer
representatives \(u_i\) in an interval of length \(h^{1/8}\).
Translate to \(0\le u_i\le h^{1/8}\), changing \(b\) accordingly.
For this section only, set
\[
   s=\lfloor R/6\rfloor,\qquad K=\lceil64(R+1)/63\rceil,
   \qquad d_0=K+s-1,\qquad n=d_0+1+s.
\]
Thus \(.16R\le s\le R/6,\ d_0+1<1.19R,\ n<1.36R\).
Use the divisor \(h_0\) of \(h\) keeping full factors \(p^v\)
only where \((p-1)v\ge64\). This omits at most an absolute
constant factor, since each omitted prime is at most 64 and
its exponent is bounded. In particular
\(\log h_0\ge .99L\) for large \(h\). At all retained primes,
\(v_p(dh)=v=v_p(h)\) in the notation of §1, including
\(p=2\) if retained. Therefore at these primes the degree-\(j\)
exponential coefficient has valuation at least
\(63jv/64\). Truncating \(P,Q\) of §1 to degree \(K\)
suffices modulo \(h_0^R\), also after the affine substitution.

**Claim.** At least one of the two \(s\)-column families
\[
             \{u^j/x:0\le j<s\},\qquad
             \{u^j/y:0\le j<s\}                               \tag{6}
\]
is independent modulo \(V_{d_0}\). Unlike in (3), simple
pole separation alone is insufficient; the numerators here
depend on \(u\).

If both fail, there are nonzero polynomials \(B,E\) of
degree \(<s\) and \(A,C\) of degree at most \(d_0\) with
\[
             x_i A(u_i)=B(u_i),\qquad y_i C(u_i)=E(u_i).
\]
The polynomial \(hAC-BC-AE\) is identically zero: it vanishes
at the \(3R>2d_0\) nodes. Reduce \(A/B\) to \(A_0/B_0\)
with coprime rational polynomials and jointly primitive integer
coefficients. Then \(C/E=A_0/(hA_0-B_0)\) is also reduced.
Thus \(\deg B_0<s\) and \(\deg(hA_0-B_0)<s\); consequently
\(\deg A_0<s\). On all but at most \(s-1\) exceptional
nodes (zeros of \(B\)) one has \(A_0(u_i)=B_0(u_i)/x_i\).

We rule out this small rational interpolation by an integral
exponential calculation. Choose \(N_0=2(d_0+1)\) of the
nonexceptional nodes, possible since \(N_0+s\le3R\).
The ordinary size of the differences gives
\[
  \sum_{p\mid h_0}\log p
       \sum_{i\ne j}v_p(u_i-u_j)
            \le N_0(N_0-1)L/8.
\]
For some \(p\mid h_0\), with \(v=v_p(h)\), the inner sum
is at most \(N_0(N_0-1)v/(8\cdot .99)\). Keep \(d_0+1\)
nodes with smallest row sums at that prime. Every kept node
then has
\[
     v_p\left(\prod_{j\ne i,\ j\ {\rm kept}}(u_i-u_j)\right)
                 \le \frac{2(N_0-1)v}{8\cdot .99}<.61Rv.      \tag{7}
\]
The choice needs no individual large prime of \(h\).

Put \(c=-dh/a\) and \(\omega=\eta^{-1}\exp(dhb/a)\),
a \(p\)-adic unit. Here \(v_p(c)=v\). The truncated polynomial
\[
    F(Z)=hA_0(Z)-B_0(Z)+
             \omega B_0(Z)\sum_{j=0}^K (cZ)^j/j!
\]
has degree at most \(d_0\). By §1 and the improved coefficient
estimate at this prime, it vanishes modulo \(p^{(R+1)v}\)
at every kept node. Lagrange interpolation and (7) imply that
every coefficient has valuation at least \(.39Rv\):
the numerators of all Lagrange basis polynomials are integral.

Write \(B_0=\sum_{j<s} b_j Z^j\). In degrees
\(l=s,\ldots,2s-1\), with \(2s-1\le K\), the first two
terms of \(F\) are absent. Multiply the coefficient in
degree \(l\) by \(l!c^{-l}\omega^{-1}\). This gives
\[
                   \sum_{j=0}^{s-1}\binom lj j!c^{-j} b_j
                \quad\text{of valuation at least }
                (.39R-2s)v>.05Rv.                            \tag{8}
\]
The square matrix of these binomials is unimodular: subtract
successive rows by forward differences, or use the ordinary
Vandermonde determinant divided by \(\prod_{j<s}j!\).
Hence each \(j!c^{-j}b_j\), and therefore each \(b_j\),
has valuation \(>.05Rv\), since \(jv\ge v_p(j!)\).
Going back to \(F\) gives the same bound on the coefficients
of \(hA_0\). Both \(A_0,B_0\) would be divisible by \(p\),
contradicting joint primitivity. This proves the claim.

Take an invertible \(n\)-row minor using the family in (6)
given by the claim, multiplying its columns by the common
\(M=M_x\) or \(M_y\) for that shore. By (2) with degree
\(K\) at the retained primes, each extra column is congruent
modulo \(h_0^R\) to a polynomial of degree at most
\(K+s-1=d_0\). Thus the nonzero integer determinant satisfies
\[
          h_0^{Rs}
            \le n!\ h^{[d_0(d_0+1)+s(s-1)]/16}\ M^s .         \tag{9}
\]
This is impossible: in logs to base \(h\) the left side
is at least \(.99\cdot .16R^2\), while the right side is
at most \((1.19^2+(1/6)^2)R^2/16+R^2/48+o(R^2)\),
strictly smaller. The factorial estimate is uniform since
\(\log(n!)/(R^2 L)\ll\log(2R)/(R L)\). This proves (5).

## 5. Boundary

The new interval restriction is at modulus \(h^R\), **not**
at modulus \(h\). This enormous ambient order leaves ample
room for the hypothetical hot row. The argument does not show
that its actual logarithmic addresses must occupy any such
short interval, and does not resolve the original energy.

[Finite replay](../experiments/polylog_friable_scalar_log_lift.py)
checks both prime-power branches, the two-pole rank alternative,
and genuine integer determinant valuations.
