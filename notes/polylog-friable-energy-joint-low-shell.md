# Which joint frequency and resonance sectors are already paid?

17 December 2026 UTC. **Unconditional partial bounds for the
genuine double-mark receiver.** We pay a joint low-rational-resolution
part of its real Fourier Gram directly by simultaneous Ramanujan
summation. We also pay several arithmetically defined near-diagonal
sectors. The remaining joint intermediate and deep frequency mass
is not bounded here. This is not a proof of S01.

Use \(\rho=1/50\) and the notation of
[the coupled marked rows](polylog-friable-energy-coupled-marked-rows.md).
At a genuine extremizing height \(T\) we have
\(\mathcal E\ge T^\beta\) with \(\beta\) as close to \(3/4\)
from below as needed. The retained label pairs \(D,C\) are
coprime. They satisfy \(v_D,v_C\le.03+o(1)\),
\(v=v_D+v_C\), \(t\le v-.04+o(1)\),
\(|\mathcal I|=T^{t+o(1)}\), and
\(Z_{D,C}\ge T^{-2t-o(1)}\) on each retained pair.
The worst bin is \(v_D=v_C=.03,\ t=.02\): the per-pair
unnormalized target scale is \(T^{.71}\), the ordinary
aggregate Schur upper is \(\mathcal E T^{-.0125+o(1)}\),
and the aggregate lower is \(\mathcal E T^{-.02-o(1)}\).

## 1. A joint bound on common reduced rational centers

Write \(U=T/C,\ V=T/D\). Let \(X_U=A'/C\subset S(U)\)
and \(Y_V=A/D\subset S(V)\) be the **actual** two cofactor
stocks for this label pair, without any extra deletion
depending on a matched four-root comparison. Either may be
enlarged to the full corresponding stock for this bound.
Write \(F_U,F_V\) for their exponential sums and put
\[
 \mathcal G_{D,C}(\theta)=|F_U(C\theta)|^2|F_V(D\theta)|^2 .
\]
Real orthogonality gives
\(\int_0^1\mathcal G_{D,C}=|X_U||Y_V|+\mathcal E Z_{D,C}\).
Use the rational-resolution parameter
\(Q_H(z)=\min_{m\ge1}(m+H\|mz\|)\).
For \(1\le R\le T^{.405}\) let \(\Omega_R\) be the set where
both \(Q_U(C\theta)\le R\) and \(Q_V(D\theta)\le R\).
Then uniformly
\[
 \int_{\Omega_R}\mathcal G_{D,C}
 \ll T^{o(1)}\left(
  \frac{R^2}{T}\int_0^1\mathcal G_{D,C}
  +\frac{R}{T}(UV)^{2/3}\min(C,D)^{1/3}\right).                \tag{1}
\]
This uses a simultaneous transform of both **actual** squared
sums, not a pointwise bound on one shore and a moment of the
other.

Indeed choose reduced rational centers \(a/m\) for \(C\theta\)
and \(b/n\) for \(D\theta\) with \(m,n\le R\).
The induced centers of \(\theta\) are \(a/(Cm)\) and
\(b/(Dn)\). Their cross numerator has absolute value
\(O(R^2 CD/T)<1\), since \(2\log_T R+v<1\) with a
fixed margin; hence the two centers are **literally equal**.
Write this common reduced center as \(b_0/d\), put
\(m_1=(d,C),\,m_2=(d,D)\), and write \(d=m_1m_2k\).
The two denominators are \(m_2 k,m_1 k\le R\), and
the width of the intersection is at most a constant times
\[
                      \frac{R\min(m_1,m_2)}{T d}.             \tag{2}
\]
Cover \(\Omega_R\) by these periodic arcs over all
\(m_1\mid C,\ m_2\mid D,\ k\le R/\max(m_1,m_2)\) and
all unit \(b_0\bmod d\). Including triples that do not have
the two exact gcds only enlarges this positive cover.
Its total measure counted with multiplicity is
\(O(T^{o(1)}R^2/T)\), by \(\varphi(d)\le d\).

For a nonzero integer Fourier frequency \(s\), integration
against the full set of arcs with fixed \(m_1,m_2,k\)
gives the common interval transform times a Ramanujan sum.
Taking absolute values and using (2), its bound is at most
\[
 \frac{T^{o(1)}R}{T}\frac{\min(m_1,m_2)}{m_1m_2}\,
       (m_1m_2,s)\frac{(k,s)}k.
\]
The sum over \(k\) is \(T^{o(1)}\) after removing
\((m_1m_2,s)\), because
\(\sum_{k\le K}(k,s)/k\le \tau(|s|)(1+\log K)\).
In the four-root expansion
\(s=C(x-x')+D(z-z')\), the remaining gcd weight
separates **after** using the true common center:
\[
       (m_1m_2,s)=(m_1,z-z')(m_2,x-x') .
\]
The equality uses \((C,D)=1\), \(m_1\mid C\), \(m_2\mid D\);
no independence of the original projections is assumed.
For a stock of height \(H\) its pair sum weighted by
\((m,n-n')\) is at most \(T^{o(1)}H^{2/3}m^{2/3}\):
expand the gcd by \(\sum_{a\mid(m,n-n')}\varphi(a)\)
and use the genuine residue AP cap for the true
cofactor stock. Enlarge to all pairs in this last
nonnegative upper. Therefore the combined nonzero
contribution has factor
\(\min(m_1,m_2)/(m_1m_2)^{1/3}
 \le \min(C,D)^{1/3}\), proving (1).
The \(s=0\) term uses the actual full mixed energy
times the cover measure, giving the first term of (1).

After summing the actual labels, the first term of (1)
is absorbed as \(o(1)\) of the full integral. At
\(R=T^{.405}\) the second term lies
\(T^{1/600-o(1)}\) below \(\mathcal E T^{-2t}\) in the
limiting worst bin (choose \(\beta\) with fixed slack).
Indeed its exponent minus \(\beta-2t\) is
\[
    \frac13+.405-\beta+2t-\frac{2v-\min(v_D,v_C)}3+o(1);
\]
this is maximized at \(v_D=v_C=.03,\ t=.02\), with value
\(-1/600+o(1)\) at \(\beta=3/4\).
Thus the joint low-resolution Fourier region does not carry
the required aggregate mass. The common-center argument
itself is available up to \(2\log_T R+v<1\), but the
bound stops paying first. In the worst bin the interval
of common-center resolutions between about \(.4067\)
and \(.47\), and the higher resolutions where centers
can differ, remain. No simultaneous restriction of the
nonnegative arithmetic subpieces below to these signed
Fourier sectors is asserted.

## 2. Native slope strips and arithmetic prefix resonances

Let a native slope strip be
\[
 |C-\Lambda D-\Delta|\le T^{v_C-.025+o(1)},\qquad
               |\Lambda|\asymp T^{v_C-v_D}.
\]
Its center and slope are fixed in advance, independently
of the comparison, the actual \(h\) and the prime bank.
For each \(D\) the admissible \(C\)'s lie in a true
short interval of width \(T^{v_C-.025+o(1)}\), and for each
\(C\) the \(D\)'s in one of width \(T^{v_D-.025+o(1)}\).
The ordinary smooth interval cap and Schur bound the label
norm, for up to \(T^{.0005}\) such strips, by
\[
              T^{.0005+(v-.05)/6+o(1)} .
\]
Here both \(v_i\ge(21/16)\rho-o(1)>.025\).
Use this norm in place of the Frobenius norm in the
literal common-\(j\) bound to pay the strips:
\(.0005+(v-.05)/6-\beta v/2<-t\);
the worst limiting margin is \(1/3000\).
There is no implied bound for a menu that covers
all ratios. Slope strips are one excluded region,
not a substitute for the signed frequency estimate.

On each of the surviving positive comparisons, after
the true gcds \(Dg,Cg'\) are divided as before,
one can also require all four primitive roots to be
\(>T^{.8}\). If one root on the \(A\) shore is smaller,
then Cauchy in the divisor-many normalized gcds,
followed by the actual mixed fourth norms at heights
\(T^{.8}\) and \(T/(Dg)\), bounds that shore's squared
mass divided by \(\mathcal E\) by
\[
 T^{-.2\beta/2+o(1)}D^{-\beta/2}
                           \sum_{g\ {\rm smooth}}g^{-\beta/2}.
\]
The sum is subpower. Pair with the full opposite shore
to get the discard bound
\(T^{-.2\beta/4+o(1)}D^{-\beta/4}C^{-\beta/2}\);
the exchanged shore is the same. Both have strict margins
against \(T^{-2t}\). This removes comparisons using a
small root, not all \(h\)'s that happen to admit one.

Assign deterministically a true greedy prime prefix at
\(T^\xi\) with \(\xi=.435\) on each of the four
**normalized** roots, and call them \(a_1,a_2\) on the
\(A\) shore and \(c_1,c_2\) on the \(A'\) shore. For any
of the six repetitions of a prefix \(a\), the corresponding
two original roots are multiples of \(Da\) or \(Ca\) in
their respective shores, and the other two roots retain
their mandatory native divisors. Genuine four-factor
Hölder and exact division give a total normalized upper
\[
 T^{o(1)}(DC)^{-\beta/2}
                  T^{-\xi(\beta/2-1/3)}.                      \tag{3}
\]
Indeed, for each fixed actual repeated prefix use the
four dilation envelope factors, then sum \(a^{-\beta/2}\)
over its actual smooth height menu. All six repetitions
are payable; the smallest limiting margin is \(0.000625\).
No disjointness of prime supports of different prefixes
is being inferred from their distinctness.

A larger class of near-resonances is also payable. Fix
up to \(T^{.002}\) tests of the form
\[
            |a_1c_2-\Lambda a_2c_1-\Delta|\le T^{.11},
                        \qquad |\Lambda|\asymp1 .              \tag{4}
\]
Again the menu (or its rule for the fixed label pair)
is specified before the gap and comparison are varied.
The tests use the *same* genuine short prefix factors,
rather than recovering nearby factors from a congruence.
For one slope and center, count the smooth product
\(a_1c_2\) and the smooth product \(a_2c_1\) in its
specified short interval. The factor recoveries cost
divisor-many. Thus the number of prefix tuples is
\(T^{(2\xi+.11)/3+o(1)}\).

For a fixed tuple and actual \(g,g'\le T^{.09}\), the
first shore's row at a fixed physical \(h\ne0\) has at most
\[
 T^{o(1)} (T/(Dg))^{1/3} T^{-2\xi/3}
\]
possible cofactor pairs. The primitive prefix factors in
that shore are coprime, so one real cofactor is in a
single AP with the opposite prefix as step. Its interval
has the stated number of indices to the \(1/3\) power:
\(v_D+.09+2\xi\le .99+o(1)\) leaves an interior index
range. On the opposite shore, sum over all \(h\) with the
true \(DC\mid h\). Its normalized gap must be divisible
by \(D\), since that shore is a \(D\)-unit and its gcd is
\(Cg'\). For one fixed cofactor, the other is in one
unit residue modulo \(D\) with height \(O(T/(Cg'T^\xi))\).
Thus the first count on this shore is at most
\[
 T^{o(1)} (T/(Cg'))^{2/3}T^{-2\xi/3}D^{-1/3}.
\]
Multiply the row maximum by this first count; all four
cofactors remain true friable variables. Rankin at \(1/3\)
sums \(g^{-1/3}\) and \(g'^{-2/3}\) at subpower cost.
With the factor menu and up to \(T^{.002}\) tests, the
unnormalized cost of (4) is at most
\[
      T^{1-2\xi/3-2v/3+.11/3+.002+o(1)}.                       \tag{5}
\]
At the limiting worst bin this is \(T^{.708666\ldots+o(1)}\),
below the \(T^{.71-o(1)}\) lower. In other bins the
relative margin improves by \(t\le v-.04+o(1)\).
These positive nonzero-gap sector bounds persist under
the usual *averaged* rough projection by the divisor
ledger of the preceding note.

## 3. What remains of the Gram and of rough averaging

For the enlarged positive Cartesian label upper write
\(f_C(j)=r_{S(T/D_{\min})}(Cj)\) on \(j\ne0\), and similarly
\(g_D(j)\). The first-shore Gram contribution with
\((C,C')\ge T^\gamma\) is at most
\[
 T^{(v_C-\gamma)/3+o(1)}\, E^+(S(T/D_{\min})).
\]
For fixed \(C\), the smooth menu of \(C'\) that are
multiples of a divisor \(d\mid C,\ d\ge T^\gamma\)
has size at most \(T^{(v_C-\gamma)/3+o(1)}\).
Use AM–GM on genuine Gram entries and the divisor-bound
sum of the separate squared norms. For \(\gamma=.024\),
the high-overlap/high-overlap term in Cauchy's upper
(expand the two Gram sums into the high and low sectors)
is at most \(\mathcal E T^{-.0205+o(1)}\) in the worst
bin and pays for every admissible bin. With only one shore
in that sector the improvement can halve; there is no
bound of the required strength on both low-overlap Grams.
This is a bound on parts of a Cauchy upper, not a
claim that the original four-root comparisons partition
according to pairs of Gram labels on both shores.

For one or two independent rough primes, suppose their
product is \(M\). On the common-\(j\) array the
\(M\)-rescaled positive projection only inserts the
diagonal multiplier \(M{\bf1}_{M\mid j}\). Its bank
average is at most \(T^{o(1)}\) for nonzero \(j\), by
divisor counting; no attenuation of the label-constant
directions follows. Indeed on a Cartesian label patch
from two disjoint prime palettes, choose \(j\)'s units at
both palettes. Then each physical \(Cj\) or \(Dj\)
determines its label uniquely, and the abstract operator
has an all-ones rectangular block on every such nonzero
\(j\), with exact norm \(\sqrt{\#C\,\#D}\).
Distinct ratios \(C/D\) and distinct ordinary prime
labels do not disrupt that block. This is just a statement
about the operator; it does not make those vectors into
autocorrelations of the true cofactor stocks.

The zero-gap debit in the product projection is
\((M-1)|X_U||Y_V|\), not two separately reusable
diagonal budgets. In the ordinary auxiliary-prime
Fourier realization, if \(P\) is a rough prime and
\(I_P=\sum_{P\mid j} r_{X_U}(Dj)r_{Y_V}(Cj)\) includes
zero, then exactly
\[
 I_P=\frac1P\sum_{a\bmod P}\int_0^1
 |F_U(C\theta+a/P)|^2 |F_V(D\theta)|^2\,d\theta .
\]
Removing the zero shift from this mean gives
\((PI_P-I)/(P-1)\), where \(I\) is the unprojected
mixed integral. Positivity gives \(PI_P\ge I\), not a
positive share of the nonzero-gap mass on the nonzero
shifts after the true zero-gap debit. An upper for
nonzero shifts alone therefore does not pay the
ordinary-prime receiver.

[Finite replay](../experiments/polylog_friable_joint_low_shell.mjs)
checks equal centers in a toy range, the exact mixed
Fourier coefficients, the gcd separation, and the
shift projection. It is not a test of the asymptotic
bound or an assertion of S01 completion.
