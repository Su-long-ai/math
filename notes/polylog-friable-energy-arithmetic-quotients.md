# Direct arithmetic pruning of the true common-quotient receiver

17 December 2026 UTC. **Unconditional upper bounds for genuine
subsectors, and necessary conditions under a putative failure of S01.
Not a proof of S01.** Unlike the recent rational-arc work, these
bounds are on positive arithmetic comparisons. They do not presume
that any of these removals also holds inside a signed Fourier
decomposition.

Use [the two-private-mark word law](polylog-friable-energy-coupled-marked-rows.md)
in its [near-critical version](polylog-friable-energy-asymmetric-centers.md).
Write \(S(H)\) for the real squarefree friable stock, \(E_H=E^+(S(H))\)
and \(\mathcal E=E_T\ge T^\beta\), so
\(E_H\le\mathcal E(H/T)^\beta\).
In the retained bin \((C,D)\in\mathcal I\), put \(v_C=\log_T C\),
\(v_D=\log_T D\), \(v=v_C+v_D\) and \(|\mathcal I|=T^{t+o(1)}\).
All equalities of exponent bins are up to \(o(1)\);
\(t\le v-2\rho+o(1)\), \(v_i\le3\rho/2+o(1)\) and
\(\rho<1/12,\ \beta<3/4\) can be arbitrarily close to their limits
with \(\rho<\beta-2/3\).
We write \(b_*=\beta-2/3>0\).

For each pair choose the actual cofactor stock
\(X\subseteq S(U),\ U=T/C\), with \(D\)-unit roots and
\(Y\subseteq S(V),\ V=T/D\), with \(C\)-unit roots, as given
by the equality law. For the four genuine cofactors \(x,x',z,z'\)
the two physical differences are
\[
 h=C(x-x')=D(z-z')=CDj\ne0,\qquad
 b=Cx-Dz=Cx'-Dz'.
\]
The intercept \(b\) is nonzero and a unit modulo \(CD\).
The first count at a given \(j\) is \(r_X(Dj)\), the second is
\(r_Y(Cj)\), both true autocorrelations. The required
unnormalized mass is \(\mathcal E T^{-2t-o(1)}\) per pair,
and \(\mathcal E T^{-t-o(1)}\) after summing the label bin.
Only for a positive upper may the cofactors be enlarged,
using a common height based on the lower endpoint of the
corresponding label bin.

## 1. Joint removal of short roots and large true pair gcds

For different height caps \(T^{w_i}\le T\) on the four original
physical roots, the aggregate cost is at most
\[
 \mathcal E\,T^{t/2-\beta v/2+o(1)}
                  T^{-\frac{\beta}{4}\sum_i(1-w_i)}.          \tag{1}
\]
Indeed enlarge the cofactors to the corresponding shorter height
stocks, then use the original Frobenius/Cauchy comparison of the
two label-by-\(j\) arrays. A genuine nonzero difference has only
divisor-many choices of its opposite label. Each column-square
sum is bounded by the mixed correlation norm
\(\|r_{A,B}\|_2^2\le(E_A E_B)^{1/2}\), with these two true height
caps, by the literal change of variables in mixed energy and
Cauchy. This pays the sector if
\(\sum_i(1-w_i)>1/6+\epsilon\) for any fixed \(\epsilon>0\),
by choosing the near-critical slack sufficiently small.
Here \((3t-\beta v)/2\le(3/2)(1-\beta)\rho+o(1)\), tending to
\(1/32\). In particular any root \(\le T^{5/6-\epsilon}\)
can be removed. Also the entire endpoint
\(|h|\ge T-T^{11/12-\epsilon}\) is paid, since one physical root
on **each** shore is at most \(T^{11/12-\epsilon}\).

One can simultaneously require all six actual pair gcds of the
four **cofactors** to be \(<T^{3/20+\epsilon}\), for any fixed
\(\epsilon>0\). The same cutoff applies to the four physical
*cross-shore* gcds, since
\((Cx,Dz)=(x,z)\), and likewise for the other cross choices.
This equality uses precisely the genuine opposite-label unit
conditions. For a same-shore physical pair the cutoff applies
after removing its mandatory native label.

The cross-shore upper uses a useful exact transposition. For
example mark \(g=(x,z)\ge G\); it is smooth. For an upper count
only \(g\mid x,z\). For each \(g,j\) take Frobenius on the joined
label arrays and Cauchy over \(g,j\). For a fixed enlarged
cofactor height \(H\) the squared norm after the divisor-many
opposite labels at each nonzero difference is bounded by
\[
 T^{o(1)}\sum_{g\ge G,\ g\ {\rm smooth}}
        \|r_{gS(H/g),S(H)}\|_2^2.
\]
No cancellation between different \(g\)'s was assumed here:
the outer Frobenius and Cauchy are used on the joint nonnegative
sum, not a sum of already-maximized per-\(g\) bounds.
Expanding the mixed square and interchanging pairings gives the
exact identity
\[
 \|r_{gS(H/g),S(H)}\|_2^2
       =\sum_{\ell\in\mathbb Z}r_{S(H/g)}(\ell)r_{S(H)}(g\ell).
\]
For \(\ell\ne0\), Cauchy over \(g,\ell\) uses both
\[
 \sum_{g\ge G} E_{H/g}
       \ll T^{o(1)}\mathcal E(H/T)^\beta G^{1/3-\beta},
 \qquad
 \sum_{g,\ell\ne0}r_{S(H)}(g\ell)^2\ll T^{o(1)}E_H;
\]
the second is ordinary divisor counting on a genuine nonzero
gap. The separately charged \(\ell=0\) term is at most
\(H^{2/3}T^{o(1)}\), since
\(\sum_{g\ {\rm smooth}\le T}g^{-1/3}=T^{o(1)}\).
Relative to \(\mathcal E(H/T)^\beta\), the norm-square saving is
therefore the minimum of the powers in
\(G^{-(\beta-1/3)/2}\) and \(H^{-b_*}\).

For a same-shore large actual cofactor gcd \(g\), its units at
the opposite label imply \(g\mid j\). Cauchy over the divisor-many
actual choices for each \(j\), followed by the same label divisor
count after dividing the true gcd, costs
\(T^{o(1)}\sum_{g\ge G}E_{H/g}\) on that shore's norm square.
The other shore uses its full norm, leading to the same final
factor \(G^{-(\beta-1/3)/2}\) without a zero-frequency term.
In either case this beats the aggregate deficit
\((3t-\beta v)/2\) when \(G=T^{3/20+\epsilon}\);
at the limit \((5/12)(3/20)/2=1/32\), and \(H^{-b_*}\) has
strictly more saving. Taking the finite union over pair choices is
legitimate for the positive original arithmetic counts.

## 2. Two genuinely rich axes on the same surviving comparisons

The original weighted intercept is important. Before Cauchy,
let \(n_b=\#\{(x,z)\in X\times Y:Cx-Dz=b\}\) and let \(B\)
be the original unmarked full stock of roots unit at \(CD\).
The retained marked word count is
\(\sum_b n_b r_B(b)\ge \mathcal E T^{-t-o(1)}\).
The total \(\sum_b n_b\ll T^{(2-v)/3+o(1)}\).
Dropping only intercepts with \(r_B(b)<T^{b_*-\epsilon}\)
therefore costs a fixed power less than the marked lower:
\(b_*\le\beta-t-(2-v)/3+o(1)\).
Apply Cauchy on this **same** rich intercept set, then subtract
the actual point diagonal \(x=x',z=z'\).
The original strict \(\rho<b_*\) pays that diagonal. Thus the
same required \(\mathcal E T^{-2t-o(1)}\) still survives on
\(n_b(n_b-1)\) for rich \(b\).
It is not a pairing of independently selected rich axes.

After the previous large-gcd removal, choose a fixed small
\(\delta>0\) in the
[true smooth-divisor-bank first pair bound](polylog-friable-energy-smooth-gap-pairs.md).
It applies uniformly to the normalized cofactor heights
\(H/g\ge T^{.7}\) here, since the true opposite label is in
a fixed positive power range. For a kept true cofactor gcd \(g\)
define \(R_g(j,D)\) as the primitive row on the first shore
after exact division by \(g\), and write
\[
 \Gamma_X(j,D)=\max_g g^{-s}R_g(j,D),\qquad
 M_X(j,D)=\sum_g g^s R_g(j,D), \qquad s=1/3-\delta.
\]
Use analogous definitions on the other shore. At any fixed
actual nonzero \(j\) the divisor-many \(g\)'s give
\(r_{X,\mathrm{kept}}(Dj)^2\le T^{o(1)}\Gamma_X M_X\).
For the upper first budget enlarge only the actual stocks:
the first primitive gap is nonzero and still divisible by
the true opposite label \(D\). Summing over all these labels
and nonzero \(j\), the first-pair theorem costs
\((U/g)^{2/3-\delta}T^{o(1)}\) at each \(g\).
The map to primitive gaps is injective in \(j\) for fixed \(g,D\).
Then \(\sum_g g^{s-(2/3-\delta)}=\sum_g g^{-1/3}\) is subpower.
Thus the enlarged \(\sum_{D,j} M_X\ll U^{2/3-\delta}T^{o(1)}\);
the corresponding statement holds for \(Y\).
The enlarged \(M_X\) depends only on \(j,D\), not the other
label, even though the actual \(\Gamma_X\) need not.

In the sector \(\Gamma_X\le T^\lambda\), use the pointwise
square bound and Frobenius with the other shore's full
norm. It pays whenever
\[
 \lambda<\beta(1+v_D)-(2/3-\delta)(1-v_C)-3t.
\]
In the sector \(\sqrt{\Gamma_X\Gamma_Y}\le T^\lambda\),
use both pointwise bounds, followed by Frobenius on the two
enlarged \(\sqrt{M_i}\) arrays. This pays whenever
\[
 \lambda<\beta-\tfrac32t-(1/3-\delta/2)(2-v).
\]
These inequalities come respectively from comparing
\(T^{t/2}[T^\lambda U^{2/3-\delta} E_V]^{1/2}\) and
\(T^{t/2+\lambda}(UV)^{1/3-\delta/2}\) with the lower
\(\mathcal E T^{-t-o(1)}\).
In the limiting worst bin the thresholds are
\(1/96+7\delta/8\) on either shore and
\(1/24+7\delta/8\) for the geometric mean. The comparisons
improve at smaller \(v_i\) via \(t\le v-2\rho\).
Thus one can keep both these primitive row lower bounds
with fixed slack **and** the genuine rich intercept above.

The [uniform nonzero row estimate](polylog-friable-energy-mixed-cell-ap.md)
is \(r_{S(H)}(\ell)\ll T^{o(1)} H^{1/3-\epsilon_0}\)
at polynomial heights \(H\), for one fixed \(\epsilon_0>0\).
Any \(h\ne0\) permits only divisor-many actual label pairs
\((C,D)\) since \(CD\mid h\). The surviving positive aggregate
therefore uses at least
\(T^{b_*+\epsilon_0(2-v)-o(1)}\) distinct physical \(h\)'s:
each contributes at most \(T^{(1/3-\epsilon_0)(2-v)+o(1)}\),
and \(\beta-t-(2-v)/3\ge b_*+o(1)\).
For a fixed \(b\), each label pair has
\(n_b\ll T^{(1-v)/3+o(1)}\) by one true progression
(step \(D\) in \(x\)); summing \(n_b^2\) over the
\(T^{t+o(1)}\) labels shows that at least \(T^{b_*-o(1)}\)
distinct rich \(b\)'s occur as well. This does not assert
that all these values lie on one line or in one product box.

## 3. Actual quotient windows and secondary-address sectors

These per-label upper bounds can be applied before or after the
positive sector restrictions above. They do not condition Fourier
arc integrals.

* For any **fixed** divisor \(p\mid j\) with \(j/p\) in an
  interval of \(J\) consecutive indices, fix \(x\). Then \(x'\)
  is in a true AP of step \(Dp\) over at most \(1+J\) indices.
  Thus the total \(r_X\) first budget in the interval is
  \(\ll T^{o(1)} U^{1/3}(1+J)^{1/3}\).
  Pair with the uniform genuine nonzero row upper on \(Y\).
  This costs \((UV)^{1/3}V^{-\epsilon_0}(1+J)^{1/3}T^{o(1)}\).
  In particular a fixed small power \(J=T^\zeta\) is allowed,
  even in a translated window not about zero. One may also
  choose \(p\) equal to the entire part of \(j\) supported on
  a **fixed** palette of \(O(\log T/\log\log T)\) primes shared
  by this box: such \(p\le T\) have subpower cardinality,
  by Rankin at \(1/\log\log T\), so exact short quotient
  \(|j/p|\le T^\zeta\) is covered even for macroscopic \(j\).
  There is no such assertion for the entire \(y\)-palette.

* If \(b\) is in a preassigned interval of width \(T^u\) and
  \(j\) in a window of width \(T^w\), count the initial \((x,z)\)
  in the actual translated real strip \(Cx-Dz\) by the
  [mixed-cell estimate](polylog-friable-energy-mixed-cell-ap.md),
  with real resolution \(T^{1-u}\); take that resolution
  strictly between constant powers and the two heights.
  Then \(x'\) has at most \(T^{w/3+o(1)}\) true AP choices
  and \(z'\) is forced. The cost is
  \(T^{(1-v+u+w)/3-\delta'(1-u)/3+o(1)}\)
  for some fixed \(\delta'>0\) from the mixed-cell theorem.
  Thus \(u+w\le1\) is paid with a uniform fixed margin in
  near-critical bins (with the real resolution margins above). The second window may depend on the
  already fixed real starting point provided the sum of its
  AP capacities (for multiple allowed windows) is bounded
  uniformly beforehand. One can also specify \(b\bmod m\),
  with \((m,CD)=1\), and \(j\bmod n\): the former has
  unit residue correspondence on both shores and multiplies
  the mixed resolution by \(m\); the latter divides the
  consecutive AP index count by \(n\), with the usual \(+1\).
  This is a capacity statement, not a claim that the
  surviving support is concentrated in such rectangles.

* Suppose there exists a **literal** ordinary or smooth
  \(p\mid(j,b)\) and that \(b/p\) is in a specified window
  of at most \(T^\sigma\) indices. Count \((x,x')\) first:
  its difference is an actual nonzero multiple of \(D\),
  so its first budget is \(\ll T^{o(1)}U^{2/3}D^{-1/3}\).
  This fixes \(j\ne0\), hence has only divisor-many possible
  \(p\)'s, with no smoothness/probability loss. Every such
  \(p\) is a unit at \(CD\), because \(b\) is.
  The congruence on \(z\) fixes one genuine residue modulo
  \(p\). Its interval has width \(O(pT^\sigma/D)\), so
  the number of true \(z\)'s is
  \(O(T^{o(1)}(1+T^\sigma/D)^{1/3})\), with \(z'\) exact.
  This pays \(\sigma<1/4\) with fixed slack uniformly over
  near-critical bins. The center of the quotient interval
  may be a predetermined function of the already fixed
  \(j/p\); a finite menu of such rules costs its cardinality.
  This can include both \(j\) and \(b\) macroscopic, and
  does not imply an arbitrary adaptive slope cover is cheap.

* For another exact overlap test choose pairwise coprime
  actual smooth \(q_1\mid(x,z),\,q_2\mid(x',z')\),
  \(r_1\mid(x,z'),\,r_2\mid(x',z)\); here \((x,z)\)
  denotes the gcd. Put \(P=q_1q_2,\ R=r_1r_2\).
  Then \(P\mid b\), and \(h\equiv-b\bmod r_1,\ h\equiv b\bmod r_2\).
  If \(b/P\) has at most \(T^\sigma\) options, \(h\) has at
  most \(O(1+T/(CDR))\) options by exact CRT.
  For fixed \(b,h\), \(x\) lies in one true residue class
  modulo \(DPR\), using \(x\equiv0\bmod q_1r_1\),
  \(x\equiv Dj\bmod q_2r_2\) and \(Cx\equiv b\bmod D\).
  All other roots are forced. Sum the real smooth factor
  menu by the product and divisor bounds, giving exponent
  \[
    \sigma+(1-v-\log_T R)_+
                 +\tfrac13\max(1-v,\log_T(PR)).
  \]
  Equivalently, with just the two opposite factors \(r_i\)
  and each \((b\pm h)/r_i\) in a prescribed window of
  length \(T^{\sigma_i}\), use the exact congruence of
  those two physical numerators modulo \(2CD\). Its
  cost is at most
  \[
    \min(\sigma_1,\sigma_2)+(\max(\sigma_1,\sigma_2)-v)_+
            +\tfrac13\max(1-v,\log_T R).
  \]
  These are optional witnessed factor sectors, not a
  claim that unequal pairs have nontrivial overlap.

## 4. True adaptive short prefixes after gcd division

On each kept \(g_X\asymp T^{\ell_X},g_Y\asymp T^{\ell_Y}\)
bin of the true within-shore gcds, set
\[
  \xi_X=(1-v_C-\ell_X)/2-\varepsilon,\qquad
  \xi_Y=(1-v_D-\ell_Y)/2-\varepsilon .
\]
After dividing the genuine gcds, give the two true primitive
roots on each shore their first greedy smooth divisor
of size \(T^{\xi_i}\) up to a factor \(y\).
The high-root restriction above guarantees these prefixes
exist; their complements remain genuine smooth factors.
Call the prefixes \(a_1,a_2\) and \(c_1,c_2\), respectively.
For each fixed test specified independently of the true
comparison (it may depend on the labels and gcd **bins**),
restrict to
\[
       |a_1c_2-\Lambda a_2c_1-\Delta|\le T^d,\quad
       |\Lambda|\asymp1 .
\]
The true smooth product and interval bounds give at most
\(T^{(\xi_X+\xi_Y+d)/3+o(1)}\) prefix tuples, including
divisor-many recoveries from each smooth product.
For fixed prefixes and actual \(g_X,g_Y\), take the
smaller-\(\ell\) shore for the maximum over a fixed
*physical* \(h\): coprime primitive prefixes leave one
true complementary factor in a progression over at most
\(T^{2\varepsilon+o(1)}\) indices. On the other shore
sum first pairs over all \(h\) with the actual opposite
label condition; one true complementary factor lies in
one residue modulo that label. The first budget is therefore
\(T^{(1-v-\max(\ell_X,\ell_Y)+2\varepsilon)/3+o(1)}\).
Restore the true \(g_i\) factor menus of size at most
\(T^{(\ell_X+\ell_Y)/3+o(1)}\).
The total is
\[
   T^{2/3-v/2+d/3-|\ell_X-\ell_Y|/6+O(\varepsilon)+o(1)}.
\]
Thus \(d<1/8\) with fixed slack is paid uniformly in the
near-critical bins, across the surviving genuine gcd range.
A subpower menu of such tests is free; a larger menu is
charged by its cardinality. Prefixes, complements, and
the alignment tests here are not reconstructed from short
CRT addresses.

## 5. A separate pruning available for largest-prime list selection

As an alternate marking in the *same* original uniform word
law, use the largest eligible primes above \((\log T)^{6/5}\)
for the list of size \(\sigma\log T/\log\log T\) in each
root. The short-list exceptional exponent is
\(1/6+\sigma/4<\beta/3\), so the previous genuine private-mark
selection and diagonal arguments still apply for \(\sigma\)
a little above \(\rho\), both near \(1/12\).
Write \(\tau=\sigma-\rho\).
If a label contains a prime \(\le(\log T)^\lambda\),
there are at most \((\tau+o(1))\log T/\log\log T\) primes
above \((\log T)^\lambda\) left in its actual cofactor.
This uses that all eligible primes larger than a selected
low one were on that deterministic list before the mark
was removed. It need not hold for an arbitrary old list.

Put \(z_\lambda=1-1/\lambda\). The truncated-factorial
Rankin bound with the smaller-prime base gives
\[
 \#\{\hbox{such cofactors at height }H\}
   \ll H^{z_\lambda}
       T^{\tau(3/(2\lambda)-1)+o(1)}
 \qquad(6/5\le\lambda<3/2).
\]
Indeed at \(z_\lambda\) the Euler factor below the cutoff
is subpower, while the sum of \(p^{-z_\lambda}\) up to \(y\)
has power at most \((\log T)^{3/(2\lambda)+o(1)}\).
The factorial for choosing up to \(\tau\log T/\log\log T\)
prime factors subtracts \(\tau\) from the resulting exponent.
This is a bound for genuine squarefree cofactors, not
a condition on their residue representatives.

Use the cubic bound on the restricted fourth norm and
the usual true gap divisor economy in the aggregate
Frobenius upper. If just one shore has this root count,
the relative exponent in the limiting worst bin is
\((21/16)z_\lambda-19/64+O(\tau)\). If both shores have
it the exponent is \((21/8)z_\lambda-5/8+O(\tau)\).
For example the first pays **either** label containing a
prime \(\le(\log T)^{9/7}\), and the second pays **both**
labels each containing a prime \(\le(\log T)^{17/13}\),
for sufficiently small fixed \(\tau\).
To check the general ledger, the first relative exponent
is \(3t/2-\tfrac12\beta(1+v_{\rm other})
+(3z_\lambda/2)(1-v_{\rm restricted})+O(\tau)\);
the second is \(3t/2-\beta+(3z_\lambda/2)(2-v)+O(\tau)\).
Use \(t\le v-2\rho\); in each case the maximum is at
\(v_C=v_D=3\rho/2\). No claim is made that large-prime
labels disappear.

## Remaining obstruction

These remove actual exceptional shapes and give a bona fide
two-axis richness condition. Neither short quotient windows,
large gcds, predetermined resonances, nor low primes are forced
onto the general surviving high-amplitude support. No Fourier
term was discarded using any of these arithmetic inequalities.
The missing independent upper is still for the genuinely long
common quotients with fully smooth but arithmetically unrelated
primitive cofactors, or for their deep two-shore joint spectrum.

[Finite replay](../experiments/polylog_friable_arithmetic_quotients.mjs)
checks the transposed true gcd budget, selected largest-prime
list invariant, two-axis CRT and exponent ledgers. This is not
a finite proof of the analytic estimates.
