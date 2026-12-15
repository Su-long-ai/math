# Absolute ordinary-denominator receiver and an exact linked intercept

2026-12-15 UTC. **Fixed-power signed upper for a specified true
carrier near the target, and a different linked positive lower.
Their difference is essential; the energy target stays open.**

## 1. Genuine smooth denominators on the old physical word

Use \(a+d=b+c\), \(h=a-c,\ k=a-b,\ m=4hk\).
Keep a long true squarefree private \(u\mid a\) coprime to
\(b,c,d\), and write \(b=v e_0\) with \(v=T^{1-o(1)}\)
a true squarefree factor from the opposite palette and
\(e_0=T^{o(1)}\). At \(p\mid u\) the linked quartic becomes
\((v_0^2+m)^2\); its weight at a unit \(v_0\) is 1
except at its at-most-two zero classes. In particular
\(x_0=-2b\) has weight 1 since \(x_0=2k\bmod p\).

Choose a genuine replacement \(b_1=v e_1\ne b\) in the
original smoothness cutoff, with \(e_1=T^{o(1)}\). For
example replace a top prime in \(e_0\) by one of \(H\)
consecutive positive smaller labels, where \(H\) tends
to infinity as a logarithmic power. All are smooth;
membership in precisely the same dyadic/palette window
is *not* assumed. At each \(p\mid u\) a unit or weight
gate for \(x_1=-2b_1\) forbids \(O(H/p+1)\) labels.
Average the logarithms of the bad prime factors of
\(u\) and choose one actual replacement, deleting
only those factors; the deletion has logarithm
\(O((1/p_{\min}+1/H)\log T)=o(\log T)\).
The retained \(u\) is still long. The entire choice
is made before the ordinary denominator is sampled.

At \(Q=u^s n,\ n\asymp R=T^\rho\) an ordinary integer
coprime to the actual factors, primitively complete
the native \(\alpha\) and fully complete ordinary
\(\alpha\). The normalised responses are exactly
\(e_Q(\beta m/x_i)\) for \(\beta\) unit at \(u\).
Their quotient is
\[
     V_w(n)= e_{u^s n}(\beta_w\Omega_w),\qquad
     \Omega_w=\frac{2hk(e_1-e_0)}{v e_0e_1}.                    \tag{1}
\]
Set \(V_w(n)=0\) on the excluded ordinary denominators.
Here \(s\ge3\) is a fixed depth and
\(0<|\beta_w|=T^{o(1)}\) is chosen **before \(n\)**.
The outside \(\beta\) lift is not multiplied by \(n\).

Write \(\Omega_w=A_w/L_w\) in lowest terms. Its long
squarefree denominator piece comes from \(v\), except
for shared factors with \(h\) and the short label
difference; \(k\) is a unit at \(v\). Other prime-power
factors are subpower. If \((v,h)\ge T^{1-\eta}\), fix
actual \(a,b\) and enumerate an actual such divisor \(f\)
of \(v\). Then \(c\equiv a\bmod f\) and the smooth AP
cap gives at most \(T^{\eta/3+o(1)}\) choices for \(c\);
\(d\) is determined. This costs \(T^{2/3+\eta/3+o(1)}\).
After removing it the reduced denominator retains
a squarefree piece \(T^{\eta-o(1)}\) from \(v\).
This survives the fixed short numerator.

## 2. Uniform reciprocal cancellation, including ordinary primes

Exact reciprocity at the allowed denominators reads
\[
 e_{u^s n}(\beta_w A_w/L_w)
  = e_{L_w}(-\beta_w A_w\,\overline{u^s}\bar n)\,
        e\!\left(\frac{\beta_w A_w/L_w}{u^s n}\right).            \tag{2}
\]
The real factor can be dropped with fixed-power error
at the stated depth, or handled by bounded-variation
partial summation when that is more convenient.

We need a **uniform** short-interval bound for the
varying unit numerator. This follows by the elementary
CRT shift-differencing method in the
[inverse dispersion receiver](polylog-friable-energy-inverse-prime-dispersion.md).
For any polynomial interval length, with a polynomial
active squarefree smooth part, choose a residual factor
\(M_0=T^\kappa\) from the active part with \(\kappa>0\)
less than one eighth of both exponent margins.
Group the other factors into boundedly many coprime
\(q_i\) of size at most the quarter-power of the
interval length, up to subpowers. Split subpower
extra prime-power factors into classes. Short
class-Cauchy shifts \(q_i h_i\) remove all other
periodic factors. Use common shift length larger
than \(M_0\) but with shift and boundary errors
power-small. Any additive polynomial of fixed
degree is erased by taking more differences than
its degree. An affine input in a unit step at the
retained factors is allowed.

The remaining signed reciprocal rational function at
\(p\mid M_0\) has distinct simple poles unless \(p\)
divides a bounded list of nonzero signed combinations
of the true shifts. Good primes have \(O(\sqrt p)\)
complete sums by Weil, uniformly in the nonzero unit
coefficient. Assign each bad prime of a divisor
\(d\mid M_0\) to one such relation, and group by its
largest participating shift index. Revealing shifts
in increasing order, each indicated variable is
fixed mod the product of its assigned primes.
Since its shift length exceeds \(M_0\), this gives
\(\Pr(d\mid{\rm bad})\ll T^{o(1)}/d\); there are only
subpower assignments. Thus the average normalised
last complete sum is \(M_0^{-1/2}T^{o(1)}\), by
summing \(\sqrt d\Pr(d\mid{\rm bad})\).
Completion error and all fixed iterated roots
still save a fixed power. Extra coprimality restrictions
are split by divisors: large divisors are sparse, and
small divisors preserve polynomial interval length.

The same bound holds over primes \(n\asymp R\).
Vaughan decomposition gives Type I with polynomial
true inner intervals and Type II with two polynomial
lengths. Cauchy in one Type II variable leaves reciprocal
coefficient multiplied by \(\bar m-\bar m'\).
If \(m-m'\) does not absorb a fixed-power portion
of the active conductor, the same uniform bound applies.
Bad pairs have some divisor \(d\ge T^\delta\) of
that conductor dividing \(m-m'\), and total at most
\(T^{o(1)}(M_{\rm var}^2T^{-\delta}+M_{\rm var})\).
Short CRT classes can be split first; product interval
cutoffs leave interval intersections. Partial summation
and subtracting prime powers finish. The unit numerator
is uniform throughout, not a hidden varying constant in
a fixed-function theorem.

## 3. Higher absolute moments below the target threshold

Let \(E\) be the full energy at this height and
\(W\ge E/T^{o(1)}\), \(E\ge T^{\beta_E}\).
Use the proved \(E(H)\ll H^\gamma\), \(\gamma<1\),
at fixed polynomial cuts with the same smoothness
cutoff; at \(H=T^{1-\sigma}\) the cutoff is only a
fixed constant multiple of \((\log H)^{3/2}\).
For fixed previous actual second roots \(b_i\), words
whose \(b\) has a divisor \(\ge T^\sigma\) in common
with \(\prod_i b_i\) have total weight
\[
          \ll T^{o(1)} E^{3/4}T^{\gamma(1-\sigma)/4}.
\]
Enumerate divisors of the actual product, and use
Hölder with one actual slot restricted to multiples
of its divisor. The fourth moment of that slot can
be scaled to \(T^{1-\sigma}\); the full original
equality is not scaled slot by slot.

Choose \(1-\beta_E/\gamma<\sigma<\eta<3\beta_E-2\).
This is possible if
\(\beta_E>3\gamma/(3\gamma+1)<3/4\).
In a fixed \(2j\)-fold expansion first freeze all but
the last actual word. Unless the last \(b\) has
the paid large divisor overlap, its reduced denominator
has an exclusive squarefree piece of size
\(T^{\eta-\sigma-o(1)}\).
Neither the other genuine denominators nor the
short numerator labels can cancel that reciprocal
coefficient. Applying §2 to the exact combined phase
therefore gives
\[
    \mathbb E_{n\asymp T^\rho}
       \left|\sum_w z_w V_w(n)\right|^{2j}
                 \ll W^{2j}T^{-c_j}                           \tag{3}
\]
for some \(c_j>0\) (also on the ordinary prime bank).
Here \(|z_w|\le w\) is chosen before \(n\).
It also permits a polynomial drift
\(\beta_w(n)=B_w+n P_w(n)\) of fixed degree, polynomial
height, and nonzero subpower intercept \(B_w\): only
the \(B_w\bar n\) is active, and more shift differences
remove the polynomial. The native depth can be enlarged
to control the real factor. Common density-subpower
ordinary subsets, or masks with subpower separated
\(\ell^1\) in bounded word and ordinary factors, are
also allowed by Hölder and the triangle inequality.
A word's actual reciprocal-phase window is not such
a mask: its Fourier expansion can undo the phase.

## 4. Exact linked positive intercept, and why it cannot use (3)

Put \(D=e_1-e_0\), and use the same old word and same
smooth replacement. The exact complementary factors
\[
     L_w=e_Q(-2hkD/b),\quad M_w=e_Q(2haD/b)
\]
are two orientations of (1), with numerators
\(-e_1\) and \(e_1 a/k\). At exclusive primes of \(v\)
these retain the same genuine denominator active
because \(a\) and \(k\) are units. Both have moment
cancellation of the type in (3), despite the rational
look of the second retune. Indeed for any fixed unequal
integers \(r,t\), \(L_w^r M_w^t\) has numerator
\(2h D[(t-r)a+r b]\) over \(b\); the old exclusive
part stays active except for a fixed factor of \(t-r\).
For equal exponents the true linked product is
\[
                        L_w M_w=e_Q(2hD).                      \tag{4}
\]
Thus separate cancellation is not joint decorrelation.
A physical four-corner implementation takes actual
native numerators \(\beta_1=2e_1,\ 
\beta_2=e_1(2+b/k)\) at both endpoints and the alternating
product of their exact one-coordinate completions.
The result is (4); no independent word is synthesized.

The real intercept can even be nonzero and visibly
away from the origin. Take an integer \(\ell\), before
ordinary sampling, with
\(\ell(2hD)/(u^s R)\in[1/12,1/8]\), excluding
\(\ell=0\bmod p\) for \(p\mid v\) and
\(\ell=2\bmod p\) for \(p\mid u\).
For long \(u\) the interval has polynomial length;
the exclusions cost a vanishing proportion because
the marks use only top primes and
\(\sum_{p\mid uv}1/p=o(1)\).
Replace \(b/k\) in the numerator difference by
\(\ell b/k\). Then (4) has true argument in
\([1/24,1/8]\) on the entire ordinary bank.
The two marginals still have active conductors; their
archimedean factors in (2) now have bounded variation.
What makes the linked lower positive is **exact
cancellation of the long denominator in the product**.
It is not a fixed nonzero-intercept lower on the
single carrier (1).

If one insists on a fixed bounded number of the
actual common-\(v\) smooth anchors \(x_j=-2v e_j\)
with short integer numerators and no other anchor,
any combined exponent is \(m/v\) times the short
rational \(\sum_j\pm\beta_j/e_j\).
When this is nonzero, only a subpower part of the
long denominator can cancel, and (3) still applies.
When it is zero the genuine whole intercept is zero.
The \(b/k\) retune is the substantive extra operation,
not a four-phase rearrangement within that class.

**Missing:** an original-energy lower which survives on
the same uncanceled ordinary carrier as (3), or a new
crossed comparison that preserves (4) without asserting
the marginals independent.

## 5. A genuinely crossed ordinary Gram at fixed true \(h,b\)

There is a checked crossing on the **original four
independent palettes**: fix true \(h,b\) and hence
\(d=b-h\), and let actual \(a,c=a-h\) vary, each with
its genuine private \(u\mid a\). Write \(t=a/u=T^{o(1)}\),
and freeze the short replacement labels in the row.
Put \(J=2h(e_1-e_0)\), independent of \(a\) at fixed \(h,b\).
One linked leg at \(a\) is
\(e_{u^s n}(-J k_a/b)\), and the other for the same chosen
\(u\) is \(e_{u^s n}(J a'/b)\).
At fixed \(u\), their crossed weighted sum is precisely
\(e_{u^s n}(J)\) times the squared modulus of the true
cofactor sum with phase \(e_{u^{s-1}n}(J t/b)\).
Thus positivity does extend to crossed actual roots;
the ordinary mean can still be carried by its physical
diagonal.

More generally aggregate the second leg across all
actual \(u\)'s in the row. For \(s\ge2\), the ordinary
reciprocity coefficient at the fixed true smooth
denominator \(b\) is proportional to
\(t/u^{s-1}\). For a fixed \((a,u)\) and a different
\((a',u')\), a loss of all but \(T^\delta\) of the
active squarefree conductor requires a divisor
\(g\mid v,\ g\ge T^{1-\delta-o(1)}\), with
\[
             (u'/u)^{s-1}\equiv t'/t\bmod g .
\]
Here \(v\) is the long private piece of \(b\).
The short labels and \(h=b-d\) remove only subpower
factors since \(b,d\) are from different prime palettes.
These are actual residue ratios, not a generic
trace model. Enumerate \(g\) and the short \(t'\);
there are at most \((s-1)^{\omega(g)}\) CRT roots
for \(u'\) and hence \(T^{\delta+o(1)}\) true partners.
Other pairs have polynomial active conductor and
are paid by §2. For a row of real mass \(R_{h,b}\)
the ordinary \(L^2\) upper is
\[
            T^{\delta+o(1)} R_{h,b}
                  +T^{-c}R_{h,b}^2 .
\]
The number of rows is at most the actual \(b,d\) pair
count \(T^{2/3+o(1)}\). Markov even permits choosing
rows *after* the ordinary sample: the expected raw
mass in rows with relative amplitude \(\ge T^{-\zeta}\)
is at most
\(T^{2\zeta}(T^{2/3+\delta+o(1)}+T^{-c}W)\).
It does not permit rearranging the words within each row.

A genuine secondary private mark \(q'\mid c\) in its
own palette can strengthen this: at fixed \(q'\)
the bad partner must satisfy also
\(t' u'\equiv h\bmod q'\). The true moduli \(q',g\)
are coprime. If \(q'=T^{\mu+o(1)}\) with \(\mu>\delta\),
the bad partner count becomes subpower after CRT.
The actual \(q'\)-row label cost is
\(T^{\mu/3+o(1)}\), acceptable when
\(2/3+\mu/3<\beta_E\). This is a mixed-mark receiver,
not a source of a second independent phase.

At \(s=1\) the original reciprocal phase of the second
leg is independent of \(u\) at fixed \(t\); thus coherent
short-\(t\) crossed bins really can occur. Lifting that
phase to \(s\ge2\) by multiplying by \(u^{s-1}\) is
imprimitive at the native factors and does not preserve
the original primitive completion. This distinguishes
the two actual depths rather than treating them as
independent ordinary masks.
