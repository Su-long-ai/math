# Regroup at the actual marked gap: a second sparse boundary

2026-12-16 UTC. An exact alternate receiver and two conditional
high-label arithmetic payments. They do not prove the global target.

## 1. Keep the label and first group on its own gap

Write the actual sole-new word \(a+b=c+pd\), with
\(h=a-c=pd-b\) and \(k=a-pd=c-b\). Fix future labels
\(m\mid h,n\mid k\), coprime to \(p\). Instead of starting
with \(h\) or the sum, start on the real nonzero \(k\) and
the shared residue of \(a,c\bmod m\). Let \(A\) be the
old pair array \((c,b)\), and \(B\) the mixed pair array
\((a,pd)\). On active cells with both counts at least 2,
unit-weight \(A B\le2\sqrt{A(A-1)B(B-1)}\); the formula
with individual weighted self-pairs is the same as in
[the dormant potential](polylog-friable-energy-dormant-box-potential.md#3-active-real-rows-remove-huge-diagonal-weights-but-not-matchings).
The raw first square is a true zero-free old box, and
in its second square two distinct mixed pairs have
\[
       h'=a_1-a_2=p(d_1-d_2)\ne0,\qquad m\mid h'.
\]
The physical marked \(k=a_1-pd_1=a_2-pd_2\)
is unchanged. In the realignment fix \(h'\) and the
shared residue of \(a_1,pd_1\bmod n\). The array now
uses a long old pair at \(h'\) and an unscaled short
pair at \(h'/p\). The offdiagonal long square retains
\(p m\mid h'\), and the other real difference is
divisible by \(n\); the short square has the same
nonzero \(m,n\) box after undoing \(p\).
So the old debit is on the physically weighted
\(h'\)-axis, rather than on the original \(k\)-axis.
Both axes must be weighted in the potential to
charge this route. Each sparse active row of the
second array still carries its actual positive
correction unless independently paid.

This is not just swapping names in the same singleton
test. With \(m=1\), the first array forgets all residues
within a fixed actual \(k\). [Development source 68cc9900](https://github.com/Su-long-ai/math/commit/68cc990093d7877fdb3de506bce3ca12db813460)
and [exact Actions 49712064252](https://github.com/Su-long-ai/math/actions/runs/49712064252/job/153134747230)
verified 8 literal marked-axis audits, including both
regroupings of the nonself mixed comparison and the
swapped old return. In the two previously all-dual-singleton
legal product cases, 576 of 580 and 122 of 149 words
move into a non-singleton row on both first arrays.
But the 180 and 46 resulting ordered nonself comparison
counts have **no** second cell with both arrays rich: all
are short singletons. The new return has 248 and 20
old terms, respectively, but its zero-free short reference
is zero in both. The full-prefix legal prime case at
\(T=16384\) has 192,808 of 215,140 comparisons with
both arrays rich, whereas its dyadic counterpart has
388 of 3,420. These finite data locate a genuine new
boundary; they do not pay the matching correction.

Whenever \(n\) exceeds the true short window width,
there is automatically at most one short pair in a
fixed second cell: for any two first endpoints the
difference is divisible by \(n\) after undoing \(p\).
In particular \(n>T/p\) forces that second diagonal.
One cannot treat the two orientations as independent
savings on the same words.

## 2. A genuine high-label receiver with two short reading menus

Fix a dyadic legal label scale \(Q=T^{\nu+o(1)}\), \(n\asymp Q\)
(the same estimates allow subpower-width bins), and choose
one physical root from each of the two \(n\)-marked pairs.
Write them as \(x_i=u_i v_i\) with genuine smooth divisors
\(u_i\ll y T/Q\), \(v_i\asymp Q\) up to subpowers.
Every divisor in this scale can be obtained by crossing
\(T/Q\) with a prime-factor prefix; the roots are units at
\(n\), since its primes are all future. Put \(U=T/Q\).

Suppose the true two long factors each have a prescribed
short reading of either form
\[
      q_i v_i\equiv\delta_i\pmod n,\qquad
      q_i v_i^{-1}\equiv\delta_i\pmod n .
\]
The signs and type can be mixed, the \(q_i\)'s are units,
and the two menus together have at most \(T^{\chi+o(1)}\)
choices. The first menu may depend on the true \(x_1,u_1,p\)
but must specify an actual polynomial-height **nonzero**
integer \(q_1v_1-\delta_1\) or \(\delta_1v_1-q_1\),
respectively. A sufficiently short absolute first strip
ensures this; for a reciprocal reading with \(q_1=1\)
and \(v_1>1\) any integer center works. After \(n\) is
recovered the second menu can depend on the known data
and chosen \(u_2\), not on the unseen second root.
Do not count \(u_1\) as an independent short variable:
it is an actual divisor of the already known \(x_1\).
Then the nonzero reading recovers \(n\) at divisor cost.
The true residues \(x_i\bmod n\) are \(u_i\delta_i q_i^{-1}\)
or \(u_i q_i\delta_i^{-1}\), respectively. A reciprocal
\(\delta_i\) is a unit by its actual equation, not by
a density assumption.

Choose \(x_1\) in the original smooth stock, \(u_1\) at
subpower cost, then the first menu and label. The real
\(u_2\) costs \(T^{(1-\nu)/3+o(1)}\); choose the companion
of \(x_1\) in its actual residue class and one of the
second pair in the second class, at another
\(T^{2(1-\nu)/3+o(1)}\). The fourth root is forced by the
actual equality. The total tagged cost at
\(\lambda=p^{1-\beta}\) is at most
\[
               T^{4/3-\beta\nu+\chi+o(1)}.
\]
This is below the conjectured budget \(T^\beta\) for
sufficiently small \(\chi\) when
\(\nu>(4/3-\beta)/\beta\), approaching \(7/9\) as
\(\beta\uparrow3/4\). If both actual physical residue
menus are given directly, no \(u_2\) needs choosing,
and the sufficient threshold is
\(\nu>(1-\beta)/(\beta-1/3)\), approaching \(3/5\).
For this last variant, take \(x_1\) on the larger end of
its pair, so its canonical residue \(r_1<n<x_1\) gives
the literal nonzero divisor source \(x_1-r_1\).
Neither reading menu is asserted to capture any fixed
fraction of the complete stock. Dirichlet approximation
alone has a menu factor of modulus scale.

## 3. A model excluding a direct hyperbola argument without the late smoothness

For a true future squarefree \(n=T^{\nu+o(1)}\),
\(\nu>3/4\), take a genuine old smooth short stock of
size \(U^{1/3+o(1)}\), \(U=T/n\), in
\([3U/4,3U/2]\). Products of top old primes below \(3U/4\)
followed by a power of 2 give the lower exponent in
this dyad, and all are units at \(n\).
Averaging a unit \(r\bmod n\) gives some \(r\) for which
\(\gg U^{1/3+o(1)}\) actual short \(u\)'s have
\(v=(r/u\bmod n)\in[n/2,n)\) and \(T/2<uv\le T\):
for each such \(u\), the allowed interval for \(v\)
has length \(\gg n\); elementary inclusion-exclusion
for units leaves a fixed fraction of \(\varphi(n)\)
because \(\tau(n)=T^{o(1)}\) and \(\varphi(n)=n^{1-o(1)}\).
These pseudo late points have a full short-stock
modular hyperbola fiber and also an AP occupancy cap.
For an AP of \(K\) terms and step \(d_0\) write
\(g=(d_0,n)\). It forces the old \(u\) into at most one
class modulo \(g\), costing \(T^{o(1)}(1+U/g)^{1/3}\).
When \(K<n/g\) the reduced interval of inverse
residues modulo \(n/g\) has width \(K\) with unit step.
The same small-box argument as the [inverse interval
receiver](polylog-friable-energy-inverse-receiver.md)
bounds its count by
\(T^{o(1)}(1+U\sqrt{Kg/n})^{1/3}\).
To cover \(n/g>U\) here, take the true initial mark at
size a small constant times
\(\min(U,\sqrt{(n/g)/K})/y\); the actual \(u\)'s
are comparable to \(U\), and the remaining cofactor
count is exactly the displayed bound up to \(T^{o(1)}\).
The proof is still the true low-area lattice followed
by the nonzero line intercept divisor bound.
If \(g\ge U/K\) the direct bound pays, and otherwise
\(K<n/g\) and \(U\sqrt{Kg/n}\le U^{3/2}n^{-1/2}=o(1)\).
This proves \(T^{o(1)}K^{1/3}\) occupancy.
For each fixed order \(j\) with \((3U/2)^j<n\), an
exact product collision of the pseudo \(v\)'s forces
the congruence of the two real products of their
short \(u\)'s, hence integer equality. It therefore
has divisor-diagonal multiplicative energy as well.
No late \(v\) in the model is required to be smooth.
This is not a fixed physical gap or a counterexample;
it pinpoints what is not already supplied by inverse
AP caps and short-factor multiplicative moments.

Direct pointwise Fourier bounds on the inverse of
the short stock also have the wrong elementary
budget: even a square-root bound at every nonzero
frequency, followed by absolute values and Parseval
on the long smooth stock, costs
\(T^{1/6+o(1)}\), larger than the whole short stock
\(T^{(1-\nu)/3+o(1)}\) for \(\nu>1/2\).
A joint signed \(r,n\) bound, both exact gaps, or a
much stronger aggregate carrier would be needed.
[Pascadi's large-modulus smooth progression theorem](https://www.cambridge.org/core/journals/compositio-mathematica/article/smooth-numbers-in-arithmetic-progressions-to-large-moduli/D8E4EE07BDAA6D41CCD8C5455D81CD7A)
uses a fixed residue and a sufficiently large
power-of-log cutoff, not this adaptive \(\log^{3/2} T\)
receiver. The hypothesized supplies above accordingly
remain open.
