# Delete local input degeneracies and local comparison masks

18 December 2026 UTC. **A signed relative deletion on the actual
rational centers; S01 remains open.** Here the whole local
principal-input portion is first removed in \(L^4\). For the
resulting signed output expansion, one may then also delete terms
having a same-order **or** swapped input-character match on any
rough prime. The two deletions hold simultaneously; they are not
two separate upper bounds whose intersection is left uncontrolled.

Use the [true product block and its rational centers](polylog-friable-energy-rough-center-modes.md).
Write \(K(\theta)=\sum_n c_n e(n\theta)\) with genuine smooth
products, \(0\le c_n\le T^{o(1)}\),
\(N=\sum c_n\le T^{1/3+o(1)}\), support up to \(2yT\), and
\(E=\int|K|^4\). Use a genuine survivor dyad \(q\sim Q\)
with common \(B\) as in the
[proper-output deletion](polylog-friable-energy-proper-output-deletion.md):
\(BQ/T=O(1)\), \(E\ge T^\beta\), \(\beta>2/3\), and
\(B<T^{\beta-1/3-\epsilon}\) for a fixed positive margin.
The sum of \(BQ/T\) across the actual Dirichlet dyads is \(O(1)\).

## 1. Small CRT cores are held in the true phase

One need not lose \(T^{o(1)}\) times a merely logarithmic
relative saving by splitting the core into residue subboxes.
Put \(L=\log T\) and \(Y_0=\exp(L/\sqrt{\log L})\).
Discard moduli whose \(y\)-smooth part or largest square
divisor is \(\ge Y_0\): the square divisor count is
\(O(QY_0^{-1/2})\), while the sum of reciprocals of smooth
divisors \(\ge Y_0\) is
\(Y_0^{-2/3}\exp(O(L/\log L))=o(1)\) by Rankin at \(1/3\).
The rare-modulus center estimate pays these families, keeping
the strict alias margin \( (B/T)T^{o(1)}N^4\ll E T^{-\epsilon/2}\).
On the rest write \(q=w m\), where \(w\) consists of the
full \(y\)-smooth part and all other prime powers of exponent
at least two; \(m\) is squarefree and \(y\)-rough, \((w,m)=1\).
Then \(w\le Y_0^{5/2}=T^{o(1)}\), and
\[
  \sum_{w\ {\rm possible}} w^{-1}
       \ll \prod_{p\le y}(1-p^{-1})^{-1}
               \prod_{p>y}\left(1+\sum_{k\ge2}p^{-k}\right)
       \ll \log y.                                           \tag{1}
\]
At reduced \(q\)-centers keep the actual weight
\(c_n e_w(a_w n)\) conditional on the unit frequency \(a_w\),
with CRT inverse factors absorbed into the coordinates.
The roots are units at every \(p\mid m\); they need not be
units modulo \(w\). Entrywise absolute weights in a positive
upper are still just \(c_n\). Count aliases using
the true nonzero integer additive difference and enumerate
\(w=T^{o(1)}\) only on the alias terms. On a true equality count
\(q\)'s with the factor \(w\) by \(O(Q/w)\) and sum by (1).

In particular the proof of deletion of **proper rough output**
conductors transfers directly. First condition on \(a_w\),
and use the difference spectrum on the \(m\)-factor; its
coefficients at a literal difference \(s\) have modulus at most
\(D(s)=\sum_{x-z=s} c_xc_z\). A genuine \(s=0\) vanishes at each
nonprincipal local output and costs \(D(0)^2\) only at the
rough principal output. The positive true-diagonal
Euler product is unchanged. Its total gets a factor
\(\sum 1/w\ll\log y\); the alias bound gets only a subpower
factor. Thus the estimate remains relative \(o(E)\) since
\[
     \omega_y\log y=o(1),\qquad
     \omega_y=\frac{\log T}{y\log y}+y^{-2}.
\]
This proof does not declare moduli with small rough prime
factors sparse. The global unit-group output of the **real**
stock is even under \(a\mapsto-a\); after conditioning on
\(a_w\), the \(m\)-component alone need not have even parity.

## 2. Simultaneous input-primitive replacement

On normalized Haar measure of the unit coordinates, let \(P_e\)
for \(e\mid m\) average the coordinates at all primes dividing
\(e\). The exact principal average of an actual unit input
at \(p\mid m\) is \(-1/(p-1)\). Hence \(P_e K\) equals
\(\mu(e)/\varphi(e)\) times the true sum at modulus \(q/e\),
up to independent CRT permutations of remaining frequency
coordinates. In particular this uses literal root units only
at primes removed from the rough component. Set
\[
        K^\sharp=\prod_{p\mid m}(I-P_p)K
                 =\sum_{e\mid m}\mu(e)P_eK .
\]
Only input characters locally nonprincipal at **every**
\(p\mid m\) remain. By the \(L^4\) triangle and weighted Hölder,
\[
 \|K-K^\sharp\|_4^4
 \le \left(\sum_{e\mid m,e>1}\frac1e\right)^3
             \sum_{e\mid m,e>1} e^3\|P_eK\|_4^4
 \ll \omega_y^3\sum_{e\mid m,e>1}e^{-1}
                                   \|K\|_{4,U_{q/e}}^4 .     \tag{2}
\]
For the last norm the \(w\)-component is still held
conditionally, and the remaining rough numerator average
can be replaced by the full additive residue average,
losing only a bounded ratio of cardinalities. Drop the
core phases in the resulting positive comparison.
The exact additive equality has q-menu \(O(Q/(we))\);
\(\sum_{e>1,\ {\rm rough}} e^{-2}=O(1/y)\).
For a nonzero additive difference \(j\), the actual
\(m/e\mid j\) pays divisor-many; for fixed \(m/e,w\) the
dyadic sum of \(1/e\) is bounded. Thus (2) summed with
the actual angular center weight is \(o(E)\), including
the \(w\)-core. Both \(K\) and \(K^\sharp\) have weighted
fourth integral \(O(E)\) here (use the real center
bound for \(K\) and (2)). Consequently replacing the
square \(|K|^2\) by \(|K^\sharp|^2\) costs \(o(E)\) in
its projected quadratic norm squared, by Cauchy and
\(\||K|^2-|K^\sharp|^2\|_2
 \le \|K-K^\sharp\|_4(\|K\|_4+\|K^\sharp\|_4)\).
Use the positive Hilbert norm before dropping an output projection.

## 3. Delete the full signed union of local comparisons

Consider the output character expansion of \(|K^\sharp|^2\)
projected to full conductor at all rough primes. Regard the
input characters of the two oriented factors \(K^\sharp\)
and \(\overline{K^\sharp}\) as \(\lambda,\mu\); a pair of
terms in the squared output norm has
\(\lambda\mu=\lambda'\mu'\). At a rough prime \(p\) the
two comparison events are \(\lambda_p=\lambda'_p\)
and \(\lambda_p=\mu'_p\). Their OR has the ordinary
signed sum of the same condition, the swap condition,
and minus their intersection. Inclusion-exclusion over
the union across rough primes gives masks on
nontrivial \(d\mid m\), with at most \(3^{\omega(d)}\)
conditions to check. Here \(\omega(d)\) in this count
denotes the number of prime divisors, not the small
parameter \(\omega_y\).

For one such comparison mask introduce independent
uniform multipliers \(b_1,b_2\) on just the relevant
prime coordinates; \(b_1\) tests the same condition and
\(b_2\) the swap condition, with either set equal to 1
where inactive. Orthogonality imposes exactly those
comparisons in the output inner product of
\[
 H=K^\sharp(b_1b_2 a)\overline{K^\sharp(a)},\qquad
 G=K^\sharp(b_1 a)\overline{K^\sharp(b_2 a)} .
\]
For each \(p\mid d\), the two local variables occurring in
**each** product are independent uniforms, whether same,
swap, or both are required. Independence between the
two products is not asserted or needed. Cauchy–Schwarz in
the positive averaged Hilbert norms and then dropping the
output mask bound the absolute value of this comparison
by
\[
      \mathcal C_d(K^\sharp)
        =\mathbb E_{a_{q/d}}
             \big(\mathbb E_{a_d}|K^\sharp(a)|^2\big)^2 .
\]
The inner primitive projections contract the conditional
\(L^2\) norm, independently for each outer coordinate.
Expand only the outer rough primitive projection, then
use weighted Hölder as in (2), now with
\(\sum_{e\mid m/d}e^{-1}=O(1)\). This yields
\[
       \mathcal C_d(K^\sharp)
        \ll \sum_{e\mid m/d}e^{-1}\mathcal C_d(K_{q/e}).       \tag{3}
\]
This is why simultaneous input replacement does not cost
an uncontrolled number of mask factors. It would not
suffice just to bound the two bad sets separately and
assume their signed intersection was small.

Keep \(a_w\) conditioned in (3). Expanding the positive
quadratic mean over **all** additive inner and remaining
rough outer residues gives precisely
\[
 \#_{\mathbf c}\left\{ (m/e)\mid j,\quad d\mid s\right\},
 \qquad j=x+y-z-v,\quad s=x-z ,
\]
where \(\#_{\mathbf c}\) counts real tuples with positive
weights \(c_xc_yc_zc_v\). In the inner mean the two
conditions are \(d\mid(x-z)\) and \(d\mid(y-v)\);
one is redundant because the full rough congruence
includes \(d\). The outer conditional phases have
modulus one and only further decrease the positive
upper. All changes of normalized residue averages
cost bounded \((m/\varphi(m))^{O(1)}\), never a divisor
factor multiplying a logarithmic saving.

For literal \(j=0,\,s\ne0\), the q-menu has size
\(O(Q/(wed))\), as \(e,d\) are coprime actual factors
of the same rough modulus. With the \(e^{-1}\) from (3),
\(\sum e^{-2}\ll1\). The remaining signed mask budget in
absolute value is paid by
\[
   \sum_{\substack{d>1,\ d\mid s\\d\ {\rm rough,\ squarefree}}}
                 \frac{3^{\omega(d)}}{d}
       =\prod_{\substack{p\mid s\\p>y}}(1+3/p)-1
       \ll\omega_y .
\]
After (1) the cost is \(Q\,O(\omega_y\log y)E\).
For \(j=s=0\), \(x=z,y=v\); this is the true repeated
point cost \(Q T^{o(1)}N^2\), and no divisor count on the
zero difference is used. For \(j\ne0\) fix the actual
\(r=m/e\mid j\), with divisor-many possibilities;
then \(d\mid r\), so the total weighted d-mask count
without its q factor is at most \(T^{o(1)}\).
The sum over \(e\sim Q/(w r)\) of \(1/e\) is bounded,
and \(w\) has a subpower menu. Thus the alias budget is
\(T^{o(1)}N^4\), including \(s=0\) in this alias case
if it occurs. Multiplying by \(B/T\) proves the relative
\(o(E)\) signed deletion. It is not a bound on the sum
of entrywise absolute values of the Jacobi expansion.

## 4. Remaining target

After the genuine angular centering, proper rough-output
deletion, simultaneous input pruning, and local comparison
deletion, the remaining signed correlation has:

* original real smooth product coefficients and the actual
  core phase (no \(T^{o(1)}\) residue-subbox loss at a
  merely logarithmic deletion);
* output primitive at every rough prime and even under
  the **full** simultaneous negation of unit coordinates;
* all four input characters locally nonprincipal at each
  rough prime; at each such prime the comparison is neither
  same nor swapped.

The parity statement follows also directly from
\(K^\sharp(-a)=\overline{K^\sharp(a)}\) on the complete
unit group. A fixed-power estimate for, or suitable relative
contraction on, this genuinely fully nondegenerate signed
remainder would still be needed. The local norm bounds
above do not give it. In particular no uniform decorrelation
of the genuine factor weights from a local Jacobi phase
is assumed.

[Extended finite replay](../experiments/polylog_friable_rough_center_modes.mjs)
checks the primitive input Möbius projections, local variable
independence and comparison masks, the resulting mixed norm
counts, and the conditional CRT with a core phase.
