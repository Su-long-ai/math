# The marked-gap alternative on an unweighted multiplicative stock

**Unconditional reduction, not an S01 bound.** A variational maximizer
is not required. Under failure the surviving upper-bound problem can
be posed on the whole squarefree smooth stock, twisted only by a
unit indicator. Its Fourier coefficients are a bounded multiplicative
function, not arbitrary maximizing weights. This also strengthens the
number of different necessary rows and the heights of **both** roots.

## 1. One genuine equality law without coefficient optimization

Freeze \(y=(\log X)^{3/2}\); let \(S(U)\) be all positive squarefree
\(y\)-smooth integers up to \(U\), and \(E(U)\) their ordinary
ordered additive energy. Under failure of every fixed saving, choose
\(2/3<\beta<3/4\) close to \(3/4\), and maximize \(E(U)/U^\beta\)
over \(1\le U\le X\), at \(T\). Then \(X^c\le T\le X\),
\(E=E(T)\ge T^\beta\), and
\[
          E(U)\le E (U/T)^\beta\quad(1\le U\le T).               \tag{1}
\]
Indeed the fourth-norm triangle after extracting the genuine
square parts \(z^2\) costs only \(\sum_{z\ {\rm smooth}}z^{-\beta/2}
=X^{o(1)}\), since \(\beta/2>1/3\); see
[the height argument](polylog-friable-energy-macro-fibre-gram.md).
Use \(\Psi(U,y)\le T^{o(1)}U^{1/3}\) below, including the frozen
cutoff at shorter heights. Set \(b=\beta-2/3>0,\ L=\log T\).

Give the \(E\) real words \(x-y'=z-w\) on \(S(T)\) equal probability.
(The coordinate \(y'\) is not the smoothness cutoff.) Write \(p(A)\)
for the common one-slot marginal. This is a marginal **under uniform
words**, not the uniform measure on single roots. For every substock
\(A\), four-factor Fourier Hölder gives
\(p(A)\le(E(A)/E)^{1/4}\le(|A|^3/E)^{1/4}\).
For each pair of distinct slots it also gives
\(\Pr(g\mid X_i,\ g\mid X_j)\le g^{-\beta/2}\):
the two divisible stocks have energy at most \(E(T/g)\) after
genuine division and the unmarked slots have energy \(E\).
For shared gcds take a fixed \(1/3<s<\beta/2\) and
\((3/2)(1-s)<c_0<1\). Then
\[
 \sum_{\substack{g>\exp(L^{c_0})\\g\ {\rm smooth}}}g^{-\beta/2}
 \le \exp\big(-(\beta/2-s)L^{c_0}+O_s(L^{(3/2)(1-s)})\big)=o(1).
                                                                    \tag{2}
\]
In particular with probability \(1-o(1)\) every pair gcd is at most
\(\exp(L^{c_0})\). This is what replaces the \(q<2\) marginal
collision inequality used in the variational proof.

Fix \(0<\rho<2b\), \(\rho<\sigma\), and \(1<\lambda<3/2\) such that
\[
        1-1/\lambda+\sigma(3/(2\lambda)-1)<\beta/3.              \tag{3}
\]
Apart from \(T^{-c_1}\) marginal mass, a root has at least
\(k_0=\lfloor\sigma L/\log L\rfloor\) prime factors in
\((L^\lambda,y]\). Indeed the number of exceptional roots is at most
\(T^{1-1/\lambda+\sigma(3/(2\lambda)-1)+o(1)}\) by the squarefree
Rankin and factorial argument of
[the located marks proof](polylog-friable-energy-marked-primitive-rows.md#4-sharpening-located-primes-both-roots-large-and-no-short-marked-gaps),
with only the primes \(\le L^\lambda\) in the base palette.
The marginal bound above pays for their cubic energy. Select exactly
\(k_0\) of these primes deterministically at each other root, and none
on the exception. On the event in (2) at most \(O(L^{c_0}/\log L)
=o(k_0)\) of the selected primes of the first root can occur on any
of the other three roots, since each selected prime exceeds \(L^\lambda\).

## 2. An upper-bound test for a full bounded multiplicative twist

Let \(r=\lfloor\rho L/\log L\rfloor\), \(H=\binom{k_0}{r}\).
For an order-\(r\) label \(D\), let \(A_D\) be roots selecting all
its primes, \(B_D=\{n\in S(T):(n,D)=1\}\), and \(p_D=p(A_D)\).
Let \(C_D\) be the probability that the first root selects \(D\)
and the remaining three lie in \(B_D\).
The preceding wordwise count gives \(\sum_D C_D\ge H e^{-o(r)}\)
and \(\sum_D p_D\le H\). Because \(0\le C_D\le p_D\), we can retain
labels with \(C_D\ge p_D e^{-o(r)}\) and total \(p_D\)-mass
at least \(H e^{-o(r)}\). For example, if the first lower is
\(H e^{-\eta r}\) with \(\eta\to0\), retain
\(C_D\ge p_D e^{-\sqrt\eta r}\), enlarging \(\eta\) to allow
\(\sqrt\eta r\to\infty\).

Use one joint dyadic bin \(D=T^{v+o(1)},p_D=T^{-t+o(1)}\)
of retained mass \(T^{-o(1)}\). To justify the bin count, discard
\(p_D\) below half the retained mass divided by the total label
menu \(T^{O(1)}\); then \(O(L^2)\) bins suffice. Its size is
\(T^{t+o(1)}\). As before
\(\sum_{D:\omega(D)=r}1/D\le(\sum_{n\le y}1/n)^r/r!
=T^{-\rho+o(1)}\) over eligible squarefree labels. Thus
\(\lambda\rho-o(1)\le v\le3\rho/2+o(1)\) and \(t\le v-\rho+o(1)\).

For a stock \(U\) let \(r_U(h)=\#\{(u,v')\in U^2:u-v'=h\}\).
On this bin the same two elementary Cauchy comparisons give
\[
 \begin{split}
 Z_D&=E^{-1}\sum_{h\ne0,\ D\mid h}r_{A_D}(h) r_{B_D}(h)
       \ge C_D^2-|A_D||B_D|/E,\\
 W_D&=E^{-1}\sum_{h\ne0,\ D\mid h} r_{B_D}(h)^2
       \ge D^\beta Z_D^2.                                      \tag{4}
 \end{split}
\]
For the first comparison the other energy is at most \(E\);
for the second the marked self-energy is at most \(E(T/D)\).
Crucially the real diagonal satisfies
\(|A_D||B_D|/E\le T^{-b+o(1)}D^{-1/3}\) by counting genuine
cofactors. Since \(2t-v/3\le(5/3)v-2\rho+o(1)\le\rho/2+o(1)<b\),
it is negligible relative to \(C_D^2\). Therefore
\[
 W_D\ge T^{\beta v-4t-o(1)},\qquad
 \sum_{\rm bin}W_D\ge T^{-e-o(1)},\qquad e=3t-\beta v .
                                                                    \tag{5}
\]
Each nonzero \(h\) carries only \(T^{o(1)}\) divisors, so
\(\sum W_D\le T^{o(1)}\). In particular up to vanishing errors
\[
 t\ge\beta v/3,\quad v\ge\rho/(1-\beta/3),\quad
 0\le e\le d=\tfrac32(1-\beta)\rho.                              \tag{6}
\]
Unlike a general extremal coefficient sequence, the exact root
transform here is
\[
 F_D(\alpha)=\sum_{n\in S(T)}1_{(n,D)=1}e(n\alpha).
\]
Equivalently the twist of the *full* smooth stock is
\(\mu^2(n)1_{(n,D)=1}\), which is bounded and multiplicative.
In particular the repo's [uniform multiplicative minor-arc and
high-moment theorem](polylog-friable-energy-high-restriction.md)
applies to this exact \(F_D\). With \(P_D\) the average over
translates \(j/D\), the precise remaining mass in (4) is
\(\int|P_D |F_D|^2-|B_D||^2/E\). The existing pointwise and
large-order moment estimates do **not** supply the required
fourth-moment projection upper. An independent upper beating (5)
on any such coherent bin would suffice.

## 3. What this forces in ordinary primitive positive differences

Use true gcd division \(g=(x,y')\) in each \(r_{B_D}(h)\).
Every resulting primitive gap \(k=|h|/g\) still carries \(D\).
The unweighted analogue of the row majorant can retain a factor
\(g^{1/3}\) on the row lower. Indeed a fixed \(g\) has at most
\(N_g=\Psi(T/g,y)\) roots and
\[
    E^{-1}\sum_{g\ {\rm smooth}} g^{1/3}N_g^2
       \le T^{-b+o(1)}\sum_{g\ {\rm smooth}\le T}g^{-1/3}
       \le T^{-b+o(1)} .
\]
The Euler product at exactly \(1/3\) costs \(T^{o(1)}\) by
Chebyshev. Thus the gcd Cauchy and divisor-count comparison in
[(5) of the primitive-row note](polylog-friable-energy-marked-primitive-rows.md)
bounds the total kept marked mass by \(T^{-b+o(1)}\) times the
maximum of \(g^{-1/3}R^{\rm kept}_{T/g}(k)\) over actual contributing
labels and gcds. \(R\) counts ordinary ordered pairs \(u>v'\),
squarefree, \(y\)-smooth, coprime, \(u-v'=k\).

Here are the independent discard budgets needed on the same bin.
Gcd Cauchy and the true-label divisor bound cost only \(T^{o(1)}\).

* If both primitive roots are \(\le V\), their normalized squared
  mass is at most \(T^{o(1)}(V/T)^{\beta-1/3}\):
  sum \((\min(V,T/g)/T)^\beta\) over smooth \(g\), splitting at
  \(T/V\) and using Rankin at \(1/3\).
* If either primitive root is \(\le V\), use the mixed energy
  Cauchy and (1) on the two stocks. Summing
  \((V/T)^{\beta/2}g^{-\beta/2}\) costs only
  \(T^{o(1)}(V/T)^{\beta/2}\), since \(\beta/2>1/3\).
* For one \(D\), if \(k\le J\), the genuine unit-AP spacing bound
  gives \(T^{-b+o(1)}(1+J/D)^{1/3}\) on the normalized square mass
  of these truncated pair sums: for fixed \(g\), any given root
  has at most that progression's unweighted local cap as possible
  neighbors. The square-to-first-moment factor is at most \(N_g\);
  use \(\sum N_g^2/E\le T^{-b+o(1)}\) as in the preceding note.

As before apply the norm triangle before dropping a bad component.
The first two bounds are negligible relative to \(T^{-d-o(1)}\)
with strict margins in their cutoff powers; the third is negligible
on each \(D\) provided \(b-e-t>0\) and \(\log_T J<v+3(b-e-t)\),
with strict slack. Dropping the few labels where individual bad
mass is disproportionately large retains \(T^{t-o(1)}\) labels
and their aggregate lower.

For example set \(\rho=1/20,\lambda=21/16\), take \(\sigma=.051\)
and \(\beta<3/4\) suitably close to \(3/4\). Condition (3) holds
as its left side is \((5+3\sigma)/21<1/4\). With any sufficiently
small fixed \(\epsilon>0\), one gap has at least
\[
                g^{1/3}T^{31/480-\epsilon}
\]
kept pairs, and at least \(T^{1/60-\epsilon}\) distinct gaps
each have at least \(g^{1/3}T^{19/480-\epsilon}\) kept pairs.
The first and second claims need not use the same gap. All these
gaps have at least \(r\) different prime factors in
\(((\log T)^{21/16},y]\), and **every kept pair** obeys
\[
 u>T^{191/200-\epsilon},\qquad v'>T^{19/20-\epsilon},
 \qquad k>T^{31/160-\epsilon}.
\]
To check: \(t\ge\beta\rho/(3-\beta)\to1/60\),
\(d\to3/160\). The two row exponents use \(b-e\) and \(b-e-t\);
the latter is at least \(b+(\tfrac32\beta-2)\rho-o(1)\).
The short-gap endpoint is at least
\(3b+[3/2+(9/2)\beta-6]\rho-o(1)\)
using \(t\le v-\rho,\ v\le1.5\rho\).
The high-root exponents tend to \(1-d/(\beta-1/3)=191/200\)
and \(1-2d/\beta=19/20\).

Finally the [independent-prime projection](polylog-friable-energy-prescribed-modulus.md#3-a-common-optimizer-for-almost-every-prime-of-a-larger-bank)
applies without introducing weights: \(r_{B_D}(Dm)^2\) is positive
definite, its zero mass divided by \(E\) is \(\le T^{-b+o(1)}\),
and all discard margins above are strict. For any fixed
\(0<\omega<19/480\), almost every prime \(P\sim T^\omega\) can
therefore be required to divide the rich gap in the first claim
and each of \(T^{1/60-\epsilon}\) different rich gaps in the second.
This asserts divisibility of the gap, not a common residue of all
representations at \(P\). Nothing here excludes those rows.

The finite projection, including its exact zero-gap subtraction, now has a
[Lean proof](../GoldbachResearch/SmoothEnergy/MarkedProjection.lean)
by regrouping the actual weighted quadruples at a fixed sum and refining
the first-root residue class. It needs no Fourier theorem or primality.
This does not formalize the downstream asymptotic assertion.

The [integer replay](../experiments/polylog_friable_unweighted_marks.mjs)
checks the real selected and unit events, diagonal term and two
Cauchy comparisons as well as additive/gcd multiplicities at several
cutoffs. It does not simulate or verify the asymptotic statement.
