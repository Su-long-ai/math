# Genuine score-shape transports with short rough cofactors

2026-12-16 UTC. **Exact covered sectors of the native-score
tilt; not an assumption that these sectors carry all excess.**
All roots in this note are genuine \(y\)-smooth integers at
the frozen original cutoff. Denote the uniform proper
primitive residual energy envelope
\(K_R=\sup_H H^{-\beta}F_R(H)\), where the weight of
a nonzero score is its full smooth part to exponent \(a\).
No boundedness claim for \(K_R\) is made. In some
comparisons a signed auxiliary stock is allowed; the sign
convention must consistently be included in the envelope.

### Two whole smooth gaps, and two short rough parts

For a positive primitive proper word with \(a=\max(a,b,c,d)\),
let \(h=a-c>0,\ k=a-d>0,\ s=a+b=c+d\).
If both whole gaps \(h,k\) are smooth, then
\((c,h;d,k)\) is a genuine equality of sum \(a\),
of height at most \(a\). Its common gcd is
\(\gcd(a,c,d)=1\). The inverse recovers
\(a=c+h=d+k,\ b=c+d-a\) from the ordered output.
The only internal equalities possible have \(a=2c\)
or \(a=2d\); a cross repeat \(c=k\) or \(d=h\)
would force \(b=0\). In an internal exception, choose
\(a\) and the other free original root, costing
\(T^{2/3+o(1)}\); this bound on its own gives a restricted
weighted sector, not a universal removal at large weights.
For proper transported outputs the full genuine output
score \(a\) pays \(a^a\) where the exponent denotes the
weight parameter (write it as \(n^a\) for root \(n\)).
Hence old strict-label weight \(T^{\gamma\rho}\)
pays by a fixed power for \(\gamma\rho<a\), relative
to the unrestricted residual envelope.

More generally choose any two actual nonzero scores,
write their absolute values as \(uA,vB\) where \(A,B\)
are genuine full smooth parts, \(u,v\) actual positive
rough parts. Fix the two latter integers and the signs.
There is a genuine four-term equation built from two
original roots and the smooth roots \(A,B\) with fixed
coefficients \(\pm u,\pm v\). For the two gaps use
\(c\pm u A=d\pm v B\); for the sum and first gap use
\(a+d=s+h\) after using the exact signs in \(s,h\).
Each equation, with the specified original positions,
recovers the complete original word. These are real
equations throughout, and the sum/difference or mixed
signs are allowed in Hölder. Dilation by a fixed nonzero
integer preserves the individual fourth exponential norm.
If
\[
 A\le T^r,\ B\le T^t,\quad u\le T^\mu,\ v\le T^\nu,
\]
and the three actual strict coefficients together weight
at most \(T^{\gamma\rho}\), the total of this sector is
\[
 \ll X^{o(1)}K_R\,
 T^{\beta/2+(\beta/4)(r+t)+\mu+\nu+\gamma\rho}.
\]
The unweighted fourth norms are bounded by the whole
proper residual envelope plus the ordinary degenerate
bound. For example with \(a=\gamma=.334,\beta=.748\),
\(r+t\le.5,\ \mu+\nu\le.01,\ \rho\le.8\)
the last exponent is at most \(.7447\). This assertion
concerns the actual rough parts, not arbitrary smooth
divisors of the two scores.

### Identical rough quotients: an invertible cross-product

If \(h=D r,\ k=E r\) have the **same** actual rough part,
write \(g=(D,E),p=D/g,q=E/g\). Here \(p,q\) are
coprime smooth integers (not notation for primes).
There is an exact genuine transport
\[
 (cq,ap;\ dp,aq),\qquad cq-dp=a(q-p).
\]
Its common gcd is exactly \(m=(a,c)(a,d)\); the factors
are coprime. For example a prime dividing \(m\) must
divide \(a\), since it divides \(ap,aq\); it must also
divide one of the two coprime scales, else it would
divide \(a,c,d\). If it divides \(p\), then it divides
\(c\) by the gap equation, cannot divide \(d\), and the
valuation of the common gcd is
\(\min(v_\ell(a),v_\ell(c),v_\ell(p))
=\min(v_\ell(a),v_\ell(c))\), since the valuation
of \(p\) at this prime is that of \(h\). The other
case is symmetric. In particular \(m\mid pq\), so
the normalized output recovers \(a/m\) as the gcd
of its last-positioned roots \(ap/m,aq/m\); the
two scales and the divisor-many \(m\)'s recover
the entire original word. With strict \(D,E\) the
peel is one.

The output height is at most \(T\max(p,q)/m\) and
its two difference scores have full smooth parts
at least \(a/m\) and exactly \(\operatorname{lcm}(D,E)/m\).
Thus relative to \(F_R\), for a source weight
\(T^{\gamma\rho}\) the cost exponent relative
to \(K_R T^\beta\), up to subpowers, is
\[
 \gamma\rho+\beta\log_T\max(p,q)
 -a\max(1,\log_T\operatorname{lcm}(D,E))
 -(\beta-a)\log_T m,
\]
where \(a\) in this exponent denotes the weight parameter,
and the actual largest root is macroscopic in its dyad.
This is useful, for example, when \(D,E\) are close
after their actual common factor is removed. It does
not pretend they have the same rough quotient if not.

The only possible internal repeated-root exceptions
of this transported word are \(cq=ap\) or \(dp=aq\).
In the first, \(q>p\) and the original tuple is
\((pq,p^2+pq-q^2;\ p^2,q(2p-q))\) times the
positive rational \(gr/(q-p)\). The four integer
entries have gcd one, so primitivity forces this
rational to be one. Positivity gives \(q/p<(1+\sqrt5)/2\),
and \(p,q\) are both of order \(\sqrt T\); the other
case is symmetric. Thus these exceptions have at
most \(T^{1/3+o(1)}\) original choices. Cross coincidences
would give \(p=q\) or a zero original gap and are
absent. The absolute exception weight at most
\(T^{1/3+\gamma\rho+o(1)}\) is separate from the
proper comparison.

There is a matching algebraic variant for the sum and
a gap of equal rough part. If \(s=D r,\ h=E r\)
with \(D>E\), set \(p=D/g,q=E/g\) as above.
Then
\[
 q b+p c=p a-q a=a(p-q).
\]
This is a true mixed-sign smooth comparison; its
common gcd is \((a,b)(a,c)\), by the same
valuation calculation. Recover the scales and
the divisor-many peel from the pair \(pa,qa\).
This identity gives a full *native* smooth score
factor from \(a\), which need not be strict on the
four transported roots. No bound on a one-strict-label
potential follows merely from treating it as strict.

If the actual rough parts differ, say \(h=D r,\ k=E v\),
the exact identity instead has the additional term
\[
 cq-dp-a(q-p)-g p q(v-r)=0 .
\]
Even when that word is a genuine smooth positive two-versus-two
after choosing the sign and using a smooth difference of the
rough parts, its previous smooth score factor from \(a\) does
not automatically persist. These fixed-positive results
do not assert a supply of equal rough parts at the original
extremizing stock.


### A genuine paired short-mismatch sector

There is a weaker but useful comparison when the two
actual normalized quotients differ. Assume \(D=g p\)
and \(E=g q\) are strict labels on the two true gaps,
\((p,q)=1,\ p\ne q\). Write
\(h=g p r,k=g q v\) with their actual integral quotients
and set the signed \(\Delta=v-r\); no smoothness of
\(\Delta\) is used. Let
\[
 g\asymp T^\xi,\quad p\asymp T^\pi,\quad q\asymp T^\nu,
 \quad |\Delta|\le T^\delta,\qquad
 \omega=\max(\pi,\nu).
\]
The letter \(q\) here denotes a genuine scale, not an
auxiliary prime. On a genuine fixed group \((a,g,p,q,\Delta)\)
the actual points \((c,d)\) satisfy the exact affine equation
\[
 c q-d p=a(q-p)+gpq\Delta.
\]
Two distinct original words in this same group give the
literal genuine equality
\[
 (c_1q,d_2p;\ c_2q,d_1p).
\]
It is proper: same-lane roots are distinct (one determines
the other in the affine equation); equality across lanes
would force \(p\mid c_i\) and \(q\mid d_j\), impossible
under the unit assumption with \(p\ne q\) and \((p,q)=1\).
All four roots are smooth and at height \(O(T^{1+\omega})\),
and a true difference score is divisible by \(pq\).
The primitive common peel is coprime to those labelled
scales. Recover \(p,q\) divisor-many from the actual split
roots, and after restoring the possible peel recover \(g\)
divisor-many from the nonzero true \(c_1-c_2\).
For each of at most \(O(T^\delta)\) possible signed
\(\Delta\)'s, recover \(a\) from the displayed affine
equation and thereby both original words. A
full cap over output heights can fold the genuine
peels by the smooth \(m^{-\beta}\) sum.

For the bare output bound, if the original one strict
score weight is at most \(T^{a_1\tau}\), Cauchy over
groups, of which there are at most
\(T^{1/3+(\xi+\pi+\nu)/3+\delta+o(1)}\), now pays a
source power saving whenever
\[
  a_1\tau+
 \tfrac12\bigl[\beta(1+\omega)+1/3+
                   (\xi+\pi+\nu)/3+2\delta\bigr]<\beta.
\]
Indeed if the source count were smaller than the number
of groups one is already in a paid case under this same
strict inequality. Otherwise the many proper pairs of
source words in the true groups supply the stated lower
bound for the genuine output family. A residual energy
envelope with full output score weight can in addition
subtract \(a(\pi+\nu)/2\) from the displayed left-hand
side; that stronger output is not strict at \(p,q\).
For instance the bare inequality is strict at
\(a_1=.270,\beta=.748,\tau=.23,\xi=.01,\pi=\nu=.17,
\delta=.005\), giving \(.72968\) on the left.
This is another rigorously bounded parameter sector,
not an assertion that actual rough quotients must fall
inside it.


### Keep integer coefficients, or keep the literal sum

The paired short-mismatch source also admits a direct **bare
mixed norm** encoding that does not assume smoothness of
a difference of scales and avoids the dilation height tax.
For fixed actual \(p,q\), use the true raw relations
\(q(c_1-c_2)=p(d_1-d_2)\), and apply Cauchy to the
two fourth norms under the fixed integer dilations \(p,q\).
They are unchanged by those dilations, so the full
output count at each \(p,q\) is \(\le E(T)\).
Sum the actual smooth \(p,q\) menu of size
\(T^{(\pi+\nu)/3+o(1)}\). The original differences
recover \(g\) divisor-many, the same menu for \(\Delta\)
applies, and then \(a\) is determined exactly. No extra
unsigned properness claim about the mixed norm is
necessary. The resulting strict sufficient condition is
\[
 a_1\tau+
 \tfrac12\bigl[\beta+1/3+\xi/3
             +2(\pi+\nu)/3+2\delta\bigr]<\beta .
\]

Alternatively keep an **actual literal sum \(s\)** on each
group in place of \(a\). The equation becomes
\[
 (p+q)c-(q-p)a=p s+gpq\Delta.
\]
Two distinct words here give the mixed raw relation
\((q-p)(a_1-a_2)=(p+q)(c_1-c_2)\).
Both coefficients are fixed nonzero integers for each
actual \(p,q\). There is no need for either \(p+q\) or
\(q-p\) to be smooth, since they are frequency dilations,
not proposed smooth roots. Recover \(g\) as a divisor of
the true nonzero difference
\((a_1-c_1)-(a_2-c_2)\); it is nonzero because \(p>0\)
and the two \(a_i\)'s are distinct. Guess the actual
short \(\Delta\) and recover \(s\) from the displayed
equation. At most \(T^\eta\) choices for the genuine
literal \(s\) lead to the sufficient bound
\[
 a_1\tau+
 \tfrac12\bigl[\beta+\eta+\xi/3
             +2(\pi+\nu)/3+2\delta\bigr]<\beta .
\]
This can pay an individual true weighted high-label
score even with two rough quotients individually large.
It does not license omitting the genuine score menu
when many different scores matter.

If \(p=q=1\), then \(\Delta=(c-d)/g\).
For each real \(g,\Delta\), choose the actual pair
\((c,d)\) on that fixed difference, at cost at most
\(T^{1/3+o(1)}\). Count \(a\equiv c\bmod g\) by the
genuine smooth AP bound; \(b\) is then determined.
The \(g\) menu cancels the \(g^{-1/3}\) from this
bound. Hence this sector costs
\(T^{2/3+\delta+a_1\tau+o(1)}\) in the strict
single-label potential. A genuine uniform affine
pair saving, where applicable, improves that last
absolute sector, not every score simultaneously.

[Exact companion branch tests](https://github.com/Su-long-ai/math/actions/runs/49744226364/job/153239897268) include literal quotient coincidences, the true paired short-mismatch fixture, and rational parameter margins.
