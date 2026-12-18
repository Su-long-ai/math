# All proper output conductors are relatively small at the rough centers

18 December 2026 UTC. **A relative deletion for the original
center mass, not S01.** The previous
[rough-center analysis](polylog-friable-energy-rough-center-modes.md)
paid a fixed-power range of small conductors. Here all **proper**
output conductors on the rough squarefree core are jointly
\(o(E_{\rm box})\) in the surviving boxes. Separately, the signed
odd Jacobi-shift contribution is relatively small. The full,
primitive, **even** outputs are the remaining family; parity
does not give an upper on them.

Keep the same true factor block \(K=\sum_n c_ne(n\theta)\), where
\(c_n\ge0,\ c_n\le T^{o(1)},\ N=\sum_n c_n\le T^{1/3+o(1)}\)
and \(n\le2yT\). Write
\[
 D(s)=\sum_{x-z=s}c_xc_z,\qquad
 R(s)=\sum_{x+z=s}c_xc_z,\qquad
 E_{\rm box}=\sum_s D(s)^2=\sum_s R(s)^2 .
\]
Keep \(D(0)=\sum_n c_n^2\) explicit. Let \(q\sim Q\) be
squarefree with every prime divisor \(>y\), and write
\(P=\varphi(q)\). Uniformly on such \(q\) and their divisors,
\(q/P=1+O(\omega)\), where
\[
       \omega=\frac{\log T}{y\log y}+y^{-2}=o(1).
\]
Indeed there are \(O(\log T/\log y)\) rough prime factors
and each contributes \(O(1/y)\) to the logarithm of the
reciprocal totient ratio.

On the selected survivor boxes one may take \(B=T^\xi\)
with fixed \(\xi<\beta-1/3\), \(E_{\rm box}\ge T^\beta\),
\(\beta>2/3\), and use only the reduced approximants
with \(q\le\lceil T/B\rceil\) furnished by Dirichlet.
Thus \(BQ/T=O(1)\) and the geometric sum of these coefficients
over their denominator dyads is \(O(1)\). The off-equality
costs \( (B/T)T^{o(1)}N^4\), even over logarithmically many
dyads, are power-small relative to \(E_{\rm box}\).
One must retain this bounded \(BQ/T\), rather than multiply
a logarithmic saving by an arbitrary \(T^\varepsilon\).

## 1. Whole proper-output deletion

Apply the CRT output spectrum to the **real difference**
polynomial \(|K(a/q)|^2=\sum_s D(s)e(as/q)\).
For each output conductor \(r\mid q\), \(d=q/r\), the exact
contribution in reduced-unit Haar normalization is
\[
 \frac{r}{\varphi(r)^2}
    \sum_{\substack{\eta\bmod r\\\operatorname{cond}\eta=r}}
 \left|\sum_s D(s)\eta(s)\frac{c_d(s)}{\varphi(d)}\right|^2 .   \tag{1}
\]
Here \(c_d\) denotes the Ramanujan sum. A local nonprincipal
Gauss coefficient vanishes on \(s=0\bmod \ell\) for a prime
\(\ell\mid r\). At a prime \(\ell\mid d\), the local
principal factor is exactly \(c_\ell(0)/\varphi(\ell)=1\)
when \(s=0\bmod\ell\); it is not discarded.
The whole integer difference \(s=0\) occurs only at \(r=1\).
Split it off there by the two-term squared triangle. It costs
\(O(QD(0)^2)\) when summing the unweighted center means.
Use \(\varphi(q)/q\le1\) only on the resulting positive mode
upper when converting to the \((1/q)\sum^*_a\) normalization.

For the remaining actual nonzero \(s\), enlarge the sum of
squares in (1) to all characters of \(r\), then use Parseval.
The multiplier \(r/\varphi(r)\) is uniformly bounded.
This leaves the signed Ramanujan product on pairs
\(s\equiv t\bmod r\) having \((st,r)=1\).
Separate the **true** \(s=t\) before taking absolute values
or expanding divisor sums. For fixed \(s\ne0,d\), there are
at most \(O(Q/d)\) literal \(r\)'s giving \(q=rd\) in the box.
Uniformly in this nonzero \(s\),
\[
 \begin{split}
 \sum_{\substack{d>1\\d\ {\rm squarefree,\ rough}}}
      \frac1d\left|\frac{c_d(s)}{\varphi(d)}\right|^2
 &=\prod_{\ell>y}\left(1+
       \frac{|c_\ell(s)|^2}{\ell(\ell-1)^2}\right)-1
   \ll \omega .                                             \tag{2}
 \end{split}
\]
Each prime dividing \(s\) gives \(1/\ell\); all other primes
give \(1/[\ell(\ell-1)^2]\). The bound on \(|s|\) controls
the first sum and the convergent tail controls the second.
In particular there is **no divisor-factor loss** multiplying
\(\omega\) on the true diagonal. These modes cost
\(O(Q\omega E_{\rm box})\) before the arc weight.

For actual nonzero \(s\ne t\), now take absolute values.
There are divisor-many \(r\mid s-t\). Expand the two
Ramanujan sums into positive divisor majorants, using
\(e\mid(d,s)\) and \(f\mid(d,t)\); \(\varphi(d)\asymp d\).
For fixed \(e,f\) the sum over \(d\) can be safely enlarged
and is bounded by
\[
            \sum_{\operatorname{lcm}(e,f)\mid d}\frac{ef}{d^2}
         \ll\frac{ef}{\operatorname{lcm}(e,f)^2}\le 1
\]
up to an absolute constant. The \(e,f\) menus are divisor-many
of the two already nonzero **actual** \(s,t\).
Thus the overall alias cost before the arc weight is
\(T^{o(1)}N^4\). Summing (1) over all proper \(r<q\) and all
literal moduli in the dyad gives the relative estimate
\[
 \frac BT\sum_{q\sim Q}
      \sum_{r<q}{\rm output\ mode}(r)
 \ \ll\ \frac{BQ}{T}\big(\omega E_{\rm box}+T^{o(1)}N^2\big)
                      +\frac BT\,T^{o(1)}N^4.               \tag{3}
\]
No modulus with just a small rough prime factor was declared
power-sparse. In the actual survivor box (3) is \(o(E_{\rm box})\).
If all relevant moduli happen to have every prime factor
\(\ge T^\lambda\), the exact diagonal factor can instead be
taken \(T^{-\lambda+o(1)}\); this stronger hypothesis is
not needed for the relative deletion.

## 2. Odd Jacobi **shifts**, not just a small shift list

This is an independent check of the full-conductor signed
expansion of \(K^2\) in the previous note. For each character
\(\chi\bmod q\), define
\(T_\chi^\pm=\sum_{n,m}c_nc_m\chi(n\pm m)\), and let
\(M_{\chi,\lambda}=J_q(\bar\lambda,\bar\chi\lambda)
 Z_\lambda Z_{\chi\bar\lambda}\).
The usual unit-character orthogonality gives
\[
   \sum_\lambda M_{\chi,\lambda}=P T_\chi^+,\qquad
   \sum_\lambda\lambda(-1)M_{\chi,\lambda}=P T_\chi^- .       \tag{4}
\]
For the second equation the constraint in the Jacobi sum gives
\(t=n/(n-m)\) and the character of \(m-n\); reversing the two
actual roots gives \(T_\chi^-\). Both sides vanish appropriately
on nonunit output sums or differences. These identities hold
also when \(\chi\) is imprimitive (extended by zero off units).

The signed cross part with
\(\eta=\lambda'/\lambda,\ \eta(-1)=-1\) is therefore, in its
full primitive output normalization,
\[
  \frac{q}{2P^2}\sum_{\chi\ {\rm primitive}}
                    (|T_\chi^+|^2-|T_\chi^-|^2).             \tag{5}
\]
This is a signed difference, not an upper on
either energy separately. For all \(\chi\) by Parseval it
is a difference of the modular sum and difference energies
restricted to **unit** outputs, times \(q/(2P)\).
The unrestricted modular energies agree exactly by exchanging
two slots. Thus only their excluded nonunit bins matter.
On a true equality of either sums or differences with
actual value \(s\ne0\), the number of \(q\sim Q\) that have a
common factor with \(s\) is
\(\ll Q\sum_{\ell\mid s,\ell>y}1/\ell\ll Q\omega\).
The true difference zero costs \(QD(0)^2\); actual sums
are positive. On a nonzero real alias, the literal \(q\)
divides the nonzero output difference and pays by divisors.

To extend from primitive to all \(\chi\) in (5), bound the
error by the **two positive** square sums on imprimitive
characters. A local principal \(\ell\mid q\) contribution is
bounded using Parseval on \(q/\ell\), with the unit-output
restriction dropped only after forming the positive congruence
upper. In the normalization of (5) the cost per such real
congruence modulo \(q/\ell\) is \(O(1/\ell)\):
\(q\,\varphi(q/\ell)/P^2=(q/P)/(\ell-1)\).
On exact integer equality, summing these \(1/\ell\)'s for
each \(q\) gives \(O(\omega)\). On aliases, fix
\(q/\ell\mid s-t\) divisor-many, then sum \(1/\ell\)
over the dyad forced by \(q\sim Q\), at cost \(O(1)\).
Consequently the signed odd contribution, even summed in
absolute value per modulus, has the right hand side of (3).
This is a relative \(o(E_{\rm box})\), not a general fixed
absolute power upper and not an estimate of the even part.

For prime \(q=p\), the remaining even character spectrum
makes the limitation explicit. If \(D_p(t)\) is the actual
difference count in residue \(t\) and
\(V_\eta=\sum_{t\ne0}D_p(t)\eta(t)\), then
\[
 \sum_{\eta\ {\rm even}}|V_\eta|^2
  =\frac{p-1}{2}\sum_{t,t'\ne0}D_p(t)D_p(t')
                  (1_{t=t'}+1_{t=-t'})
  =(p-1)\sum_{t\ne0}D_p(t)^2 .
\]
The last equality uses the real signed difference symmetry.
Removing \(\eta=1\) subtracts \((N^2-D_p(0))^2\). With the paid
principal term \(\big(pD_p(0)-N^2\big)^2/(p-1)^2\), the
normalized even primitive variance is **exactly the original
nonzero additive numerator fourth moment**. Thus ordinary
character orthogonality does not prove the remaining estimate.
For squarefree composite \(q\) the same full primitive even
sector is the corresponding unit difference spectrum with
local primitive character projections; the proper outputs
needed for the full center mass have already been paid in (3).

## 3. A true factor estimate for a small list of **output** characters

The following partial estimate preserves the actual two factors;
it is different from a short list of Jacobi **shifts**.
Use the balanced genuine prefix height \(U=T^{1/2}\), so that
each factor stock has \(\le T^{1/6+o(1)}\) members and true
two-products in height \(T^{1+o(1)}\). For primitive \(\eta\)
of squarefree rough \(q\), let
\[
 \Omega_A(u'/u)=\sum_{\substack{x,x'\in A\\x'/x=u'/u}}\eta(x)
\]
on literal unit ratios modulo \(q\), and similarly
\(\Omega_D\). Then
\[
 V_\eta=\sum_{u,u',v,v'}\eta(uv-u'v')
       =\sum_{r,s}\Omega_A(r)\Omega_D(s)\eta(1-rs).
\]
The \(\ell^2\) kernel norm is at most \(\sqrt q\): after the
unitary inversion of a variable, its multiplicative Fourier
values are Jacobi sums with one primitive local input; each
has magnitude at most \(\sqrt\ell\), including the exceptional
local principal-input or principal-product cases of magnitude 1.
Thus
\[
 |V_\eta|^2\le q\,E_q^\times(A)E_q^\times(D).                \tag{6}
\]
This uses actual factor ratios, including true multiplicities.
The primitive-output normalization in (1) is \(q/P^2\), so
multiplication by the \(q\) in (6) costs only \((q/P)^2\).

Each \(E_q^\times(A)\) has integer equality part
\(\ll T^{o(1)}|A|^2\) by actual-product divisor multiplicities.
Its alias sum over \(q\sim Q\) is \(\ll T^{o(1)}|A|^4\) by
nonzero true product differences and their divisors. Its
pointwise alias count is \(\ll T^{o(1)}|A|^2(T/Q)^{1/3}\)
by fixing the first actual product and applying the genuine
smooth AP cap to the second, with divisor multiplicity allowed.
Likewise for \(D\). Therefore
\[
 \sum_{q\sim Q} E_q^\times(A)E_q^\times(D)
    \ll T^{o(1)}\big(QT^{2/3}+T+T^{4/3}Q^{-1/3}\big).
\]
At the limiting box, after the arc weight \(B/T\), the exponents
are \(2/3,5/12,5/9\). Any list, possibly varying with \(q\), of
at most \(T^{1/12-\varepsilon}\) full primitive output characters
is paid by a fixed power. This is not a bound for the full
even family of order \(Q\). Neither (3), (5), nor (6) pays
that family, so S01 remains open.

[Extended finite replay](../experiments/polylog_friable_rough_center_modes.mjs)
checks difference CRT including zero and proper modes, the
signed parity identity, the even equivalence, and the true
factor ratio formula in addition to the earlier checks.
