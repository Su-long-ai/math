# Cubic residue fibres in the true cross-coprime receiver

18 December 2026 UTC. **Uniform modular estimates and paid subregions,
not a bound for the general fourth energy.** All roots below are
actual smooth integers. In particular, after a residue hit the root
\(x=qa\) is still determined by the literal equation; a formal
residue representative is not substituted for it.

Freeze \(y\le C_0(\log V)^{3/2}\), and take \(H\) between fixed
positive powers of \(V\). The bounds \(H^{o(1)}\) are uniform with
fixed power margins. Use the [cross-coprime receiver](polylog-friable-energy-cross-coprime-reduction.md)
\[
 x-x'=z-z'=k\ne0,\qquad \gcd(xx',zz')=1,\qquad
 h=x-z,\quad s=x+z'=x'+z .
\]
The [reduced reciprocal numerator](polylog-friable-energy-reciprocal-words.md)
\(r\) satisfies \(T_3:=Cr=-hks\), where
\(C=\gcd(k,xx'zz')\) is positive and smooth.

## 1. Fixed higher moments of real residue occupancy

For any integer \(q\) in \(H^\kappa\le q\le H^{1-\kappa}\) with
fixed \(\kappa>0\), let \(m_H(t)\) count actual smooth roots in
\([1,H]\) in the unit class \(t\bmod q\). For each fixed integer
\(j\ge2\), there is \(\rho>0\) such that
\[
       \sum_{t\in(\mathbb Z/q)^\times}m_H(t)^j
       \ \ll\ H^{j/3+o(1)}q^{-(j-1)(1+\rho)/3}.              \tag{1}
\]
The saving \(\rho\) can decrease with \(j\); no growing-moment
version is used.

Put \(B=q^{1+\rho}\) with \(B\le H\). On the short stock up to
\(yB\) denote the unit occupancies by \(b(t)\). The true AP cap
and the [proved nonzero smooth-gap bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
at the polynomial short height \(yB\) give, for a uniform
\(\epsilon_0>0\),
\[
\begin{split}
 \sum_t b(t)&\ll H^{o(1)}B^{1/3},\\
 \max_t b(t)&\ll H^{o(1)}(B/q)^{1/3},\\
 \sum_t b(t)(b(t)-1)&\ll H^{o(1)}(B/q) B^{1/3-\epsilon_0}.
\end{split}
\]
The last line sums only actual nonzero multiples of \(q\).
The factors \(y\) in the short height and the AP length are
subpower. For each fixed \(j\), the off-diagonal part of \(b^j\)
is at most a constant times
\(\max(1,b)^{j-2}b(b-1)\). Hence \(\sum b(t)^j\ll H^{o(1)}B^{1/3}\)
if \((j+1)\rho/3<(1+\rho)\epsilon_0\). The exponent
\(\epsilon_0\) can be chosen on one fixed polynomial height range
before decreasing \(\rho\).

Every actual root \(n\ge B\) has a true greedy prime-factor prefix
\(b\in[B,yB]\) (overshoot by at most one prime \(\le y\)), with
true cofactor \(d=n/b\le H/B\); for \(n<B\) set \(d=1\).
Unit \(n\) has unit \(b,d\). Summing over the
\(H^{o(1)}(H/B)^{1/3}\) possible smooth cofactors can only increase
the counts, irrespective of nonunique factorizations. The residue
map for each actual \(d\) is a permutation on units. Thus
\(\|m_H\|_j\le H^{o(1)}(H/B)^{1/3}\|b\|_j\) by Minkowski.
This proves (1). Multiplying the **long** second moment by the
long AP cap would not give the same saving at the displayed
\(\rho\) for all \(j\).

## 2. A fixed cubic residue after revealing a true private factor

Let \(q\in[Q,yQ]\) be an actual squarefree smooth divisor of
\(x\) which is private, \(\gcd(q,x'zz')=1\). Assume
\(Q=H^\alpha\) on a fixed strict polynomial subrange of \((1,H)\).
Set \(u=x',v=z,w=z'\). Expanding the literal equation
\(x=u+v-w\) gives
\[
 T_3+uvw=x J_0,\qquad J_0=(u+v)w-uv,
 \qquad w\equiv u+v,\quad T_3\equiv-uvw\pmod q.              \tag{2}
\]
All three unmarked residue coordinates are units, so any
admissible residue of \(T_3\) is a unit as well. Also
\(q\) is coprime to \(C\) because it is coprime to \(x'\) and
every prime dividing \(q\) divides \(x\).

For each fixed residue \(t\) of \(T_3\), the hyperedges are the
unit triples \((u,v,w)\bmod q\) solving
\(w=u+v,\ -uvw=t\). At a prime factor of \(q\), fixing \(u\)
leaves a quadratic in \(v\) with unit leading coefficient;
fixing \(v\) is symmetric; fixing \(w\) uses \(v=w-u\) and
also has unit leading coefficient. Thus every axis has degree
at most \(2^{\omega(q)}=H^{o(1)}\) by the squarefree CRT.
This includes \(2\), where two units cannot sum to a unit.
No corresponding bound at singular prime-power lifts is presumed.

For a fixed \(q,t\), Hölder over these residue hyperedges gives
\[
 \sum_{\rm edges}m_H(u)m_H(v)m_H(w)
 \le 2^{\omega(q)}\sum_{\xi\bmod q}^{*}m_H(\xi)^3
 \ll H^{1+o(1)}q^{-2(1+\rho)/3}.                           \tag{3}
\]
Only actual lifts are weighed; \(x=u+v-w\) as an integer is
then forced and has at most one value. Equation (3) is a positive
upper after imposing or dropping the final check on that forced \(x\).
It does not require replacing the three root inventories by
complete unit sets.

For each \(q\), prescribe at most \(D_{\rm res}\) possible
\(T_3\)-residues, with no dependence on the three hidden roots.
The true \(q\)-menu has size \(H^{o(1)}Q^{1/3}\), so the count
of marked words is at most
\[
          D_{\rm res} H^{1+o(1)}Q^{-(1+2\rho)/3}.           \tag{4}
\]
Existence of such a \(q\) per word is bounded by the marked count.
If the prediction is instead specified for each actual \(x=qa\)
as well as \(q\), one may first union its lists for the
\(\ll H^{o(1)}(H/Q)^{1/3}\) possible true smooth \(a\)'s.
If the lists are for \(r\) rather than \(T_3\), one must in
addition specify a menu for \(C\) before the hidden roots are
chosen, and use the union of \(C\) times the lists. In particular
the subregion \(C\le D_{\rm can}\) admits the full smooth
menu of such \(C\), costing \(H^{o(1)}D_{\rm can}^{1/3}\).
No assertion is made that \(C\) is known from \(x,q\).

For \(D_{\rm res}=H^\gamma\), (4) is below \(H^{3/4}\) with
a fixed margin if \(\alpha(1+2\rho)>3/4+3\gamma\).
Even with the actual \(x\)-dependent reduced-numerator lists,
\(\alpha=0.90,\ \gamma=0.01,\ D_{\rm can}=H^{0.01}\) gives the
exponent \(1-0.90/3+0.10/3+0.01+0.01/3=56/75<3/4\) before
using \(\rho\).

## 3. A genuine extra lift, and the limit of the modular argument

If \(q\mid J_0\) in (2), then
\(u^2+uv+v^2\equiv0\bmod q\). At each prime of \(q\),
\(\eta=u/v\) is a root of \(\eta^2+\eta+1=0\); there are at
most two, including a double root at \(3\) and no root at \(2\).
Both \(\eta\) and \(1+\eta\) are units. For any fixed one of
\(u,v,w\), specifying \(\eta\) determines the other two unit
residues. Thus (3) and (4) hold for this true extra-lift
subregion with no prescribed \(T_3\) list and \(D_{\rm res}=1\).
In particular when \((a,q)=1\), \(q\mid J_0\) is exactly
\(q^2\mid T_3+uvw\). That second divisibility does not follow
from \(q\mid x\): e.g. at a private \(p\equiv2\bmod3\)
the form \(u^2+uv+v^2\) is a unit, and
\(v_p(T_3+uvw)=v_p(x)\).

A finite exact check in the true top dyad \(H=65536,\ y=71\)
has \((x,u,v,w)=(42883,52327,35351,44795)\), with all six pair
gcds one. The factorizations are \(19\cdot37\cdot61\),
\(11\cdot67\cdot71\), \(23\cdot29\cdot53\), and
\(5\cdot17^2\cdot31\). Here \(q=x=42883>H^{3/4}\),
\(T_3=6236729733024\), and \(J_0=2077724233=48451q\).
This only shows the genuine lift is possible at long physical
gaps, not that it is typical or forced.

At a frozen extremal scale with
\(E(U)\le (U/H)^\beta E(H)\) for \(U\le H\) and \(\beta>2/3\),
private large squarefree factors themselves are not the main
obstruction. Indeed, discard any slot \(<H^{1-\eta}\) by
the mixed \(L^4\) energy inequality. Discard a slot divisible
by \(d^2\), for a true smooth \(d>H^\eta\), by Minkowski and
\(\sum_{d>H^\eta}d^{-\beta/2}\ll H^{-\eta(\beta/2-1/3)+o(1)}\).
For either same-shore pair gcd larger than \(H^\eta\), work on
the literal \(k\ne0\): divisor-Cauchy on that pair row gives
its squared norm at most
\(H^{o(1)}\sum_{d>H^\eta}E(H/d)\), and Cauchy against the
other row pays a fixed power relative to \(E(H)\).
The two divisor sums here run over true smooth \(d\) with
the cutoff frozen. Thus outside a relative power-small
exception both same-shore gcds are at most \(H^\eta\)
and \(C\le H^{4\eta}\). Divide a retained root by its largest
square divisor \(d^2\), then remove primes shared with its
actual same-shore partner. The remaining private squarefree
divisor is at least \(H^{1-4\eta}\), and so admits a private
prefix near any fixed \(H^\alpha\) with \(\alpha<1-4\eta\).
If valuation exactly one in the root is also required, remove
the primes of \(d\) as well and use \(\alpha<1-5\eta\).

Neither the private factor nor the nonprincipal local cubic
character cancellation supplies a small \(T_3\)-menu.
Without a residue restriction, \(u+v-w=0\bmod q\) has two
free residue coordinates. For instance the ordinary discrete
Young bound on the three positive stocks gives only
\(\|m_H\|_{3/2}^3\le\|m_H\|_1\|m_H\|_2^2
\ll H^{1+o(1)}q^{-(1+\rho)/3}\) per \(q\) before checking
the true smooth quotient \(a\). The general simultaneous
smooth-quotient count, and S01, remain open.
