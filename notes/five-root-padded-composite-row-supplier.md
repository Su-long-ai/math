# Five-root padded-composite row supplier: critical modulus is already present, only the score-shift menu is missing

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved a direct critical-height terminal for the composite labels supplied by the padded dual-prime inverse; identified the exact remaining projection gap.  No single-native-prime raw-menu assumption is used.

This note connects two previously separate pieces:

* the all-density padded two-prime inverse
  \`notes/support-padded-all-density-dual-prime-inverse.md\`; and
* the five-root same-slot composite/CRT terminal.

The conclusion is stronger than trying to manufacture a raw \((h,v)\)
menu from one native prime.  In the fixed/subpower-amplitude regime the
padded inverse already supplies a **known-scalar composite modulus of
critical size**.  The only missing datum is a short five-root menu for one
cross-pair score shift.

## 1. The composite score row attached to a true four-root record

Let
\[
 P(X)=aX^3+bX^2+cX+d_0,\qquad a\ne0.
\]
For a true signed record
\[
 e=(x,y,z,w),\qquad
 t_e=P(x)-P(y)-P(z)+P(w),
\]
use the cross pairing
\[
 U_e=(x,w),\qquad V_e=(y,z),
\]
and write
\[
 C_e=T(U_e)=T(V_e)\pmod m,\qquad
 T(u,v)=P(u)+P(v),                                      \tag{1}
\]
whenever \(m\mid t_e\).

Also put
\[
 \Phi(u,v)=P'(u)+P'(v)-2c
          =3a(u^2+v^2)+2b(u+v).                         \tag{2}
\]
The four-state notation from
\`support-fixed-carry-difference-four-state.md\` is
\[
 A_e=\Phi(U_e),\qquad B_e=\Phi(V_e).
\]
The raw ordinary/quadratic defects
\[
 h_e=x+w-y-z,\qquad
 v_e=x^2+w^2-y^2-z^2
\]
satisfy the exact modular linear identity
\[
             A_e-B_e=3a\,v_e+2b\,h_e.                    \tag{3}
\]
Thus the four-state potentials really do contain a raw-moment projection.
But the critical five-root decoder below needs even less: only \(C_e\).

## 2. Composite same-slot score terminal

Fix one source record \(e\), so its exact nonzero scalar \(t\) and its
cross-pair score residue \(C=C_e\) are known.  Fix one actual positive root
\(x'\) in a target record
\[
 e'=(x',y',z',w'),\qquad t_{e'}=t.
\]
Let \(m\mid t\), with all prime factors good for the fixed cubic, and put
\[
             \tau=C_{e'}-C_e\pmod m.                       \tag{4}
\]

Suppose the five-root prefix supplies a menu
\[
             \tau\in\mathcal T,\qquad |\mathcal T|=B.       \tag{5}
\]

### Proposition 1 — one critical composite score shift is enough

If \(m\) is squarefree with \(r=\omega(m)\), then the number of actual
target records compatible with (5) is
\[
 \ll_{P,\epsilon}
 B\,3^r\left(1+\frac{M}{m}\right)M^\epsilon.               \tag{6}
\]

In particular, for the padded two-prime labels \(m=pq\),
\[
 \#e'\ll_{P,\epsilon}
 B\left(1+\frac{M}{pq}\right)M^\epsilon.                   \tag{7}
\]
Thus if
\[
              pq\ge M^{1-o(1)},\qquad B=M^{o(1)},           \tag{8}
\]
the target is \(M^{o(1)}\)-list-decodable from the literal five roots.

### Proof

For one supplied \(\tau\),
\[
 C_{e'}\equiv C+\tau\pmod m.
\]
Since \(x'\) is exposed,
\[
 P(w')\equiv C+\tau-P(x')\pmod m.                           \tag{9}
\]
At each good prime dividing \(m\), the cubic congruence has at most three
roots.  CRT therefore gives at most \(3^r\) residue classes for \(w'\bmod
m\), and each class has \(O(1+M/m)\) actual integer lifts in the physical
interval.

Once the actual \(w'\) is fixed, the opposite pair has exact integer score
\[
             P(y')+P(z')=P(x')+P(w')-t.                   \tag{10}
\]
On the monotone/depressed tail the standard binary pair-sum factorization
lists \(M^\epsilon\) actual ordered pairs for every nonzero right-hand side.
The reflected/zero exceptional component is the same already separated in
the literal five-root terminal and costs only its existing global budget.
Summing over \(\tau\in\mathcal T\) proves (6).

Notice that no raw first- or second-moment prediction at one native prime
was used.

## 3. Why the padded inverse has exactly the right modulus scale

The padded all-density dual-prime inverse supplies two independent disjoint
prime components
\[
             p,q\asymp P_0,\qquad
             P_0^2\asymp L={c\lambda^4n^2\over D},
             \qquad D=n^{o(1)},                            \tag{11}
\]
and genuine same-level source/target records with
\[
             t\ne0,\qquad pq\mid t.                        \tag{12}
\]

At critical height \(M\asymp n^2\),
\[
             m=pq\asymp {\lambda^4 M\over D}.               \tag{13}
\]
Therefore on every fixed/subpower amplitude band
\[
             \lambda=M^{-o(1)}
\]
one has
\[
             m=M^{1-o(1)}.                                 \tag{14}
\]
This is already the modulus depth required by Proposition 1.

The selection order is also legal.  After the source quartet is fixed,
\(t\) is an explicit nonzero polynomial-height integer.  The eligible
high-band factors \(p,q\) are genuine divisors of this already-known
integer.  Their possible choices are divisor-many, hence \(M^{o(1)}\).
This is exactly the attached-divisor exception allowed by the five-root
CRT terminal, not an answer-selected prime from an unread future jump.

So the padded inverse has

1. genuine independent primes;
2. the same target carrying their product;
3. a source-known scalar certifying the product;
4. critical modulus depth in the fixed/subpower-amplitude regime.

It does **not** suffer the native-\(q\asymp n\) depth obstruction.

## 4. The remaining datum is only the score-shift support

The padded inverse does not claim that the source and target records use
the same cross-pair score residue \(C\).  Its own theorem explicitly says
that the native rows of the two blocks need not coincide.

Therefore the missing interface is precisely
\[
 \boxed{\text{five-root prefix }\Longrightarrow
        \tau=C_{e'}-C_e\text{ lies in an }M^{o(1)}\text{ menu}.} \tag{15}
\]

The strongest possible special case is \(\tau=0\).  Then the composite
modulus itself immediately gives
\[
             P(w')\equiv C-P(x')\pmod{pq}
\]
and Proposition 1 closes the target.

More generally any subpower menu in (15) is enough.  No prediction of both
raw moments, no second new prime, and no third Hensel digit is required.

## 5. Why the fixed-carry four-state theorem does not yet prove (15)

The fixed-carry theorem studies, for two records \(e,e'\),
\[
 \tau=C_{e'}-C_e,
\qquad
 z=-(A_{e'}-A_e)(B_{e'}-B_e)\pmod m,                        \tag{16}
\]
at a fixed integer carry difference
\[
             d=t_{e'}-t_e.
\]
At \(d=0\) this is exactly the same-level situation needed here.

Its proved estimate is an \(\ell^2\) upper
\[
             \sum_{\tau,z}|H_0(\tau,z)|^2
                  \ll M^{o(1)}\times(\text{normalized source scale}).
                                                                    \tag{17}
\]
The theorem is valid for the composite \(m=pq\) labels of the padded
inverse after preselecting a typical \(D_2(m)\)-bank.

But (17) is **not** a short-support theorem.  In fact an \(\ell^2\) upper,
combined with a large positive \(\ell^1\) mass, normally implies that the
occupied code support is large, not small.  The source note explicitly
warns that passing from its \(\ell^2_{\tau,z}\) bound to the positive
same-carry \(\ell^1\) mass costs a code-support factor.

Thus one must not reinterpret the four-state estimate as saying
\(\tau\) belongs to a bounded menu.  Doing so would repeat the same
projection-order error that invalidated the single-native-prime raw menu.

## 6. Per-code anchored decoder: even the full four-state code is cheap once supplied

For completeness, suppose a five-root prefix supplies one code
\((\tau,z)\) from (16), and define
\[
 \alpha=A_{e'}-A_e.
\]
On the regular subbranch
\[
             (\alpha,m)=1,                                  \tag{18}
\]
the full target residue tuple is boundedly determined modulo \(m\).

First (9) gives at most \(3^{\omega(m)}\) possibilities for \(w'\).
For each, \(A_{e'}=\Phi(x',w')\) and hence \(\alpha\) are known.  Then
\[
 B_{e'}=B_e-z\alpha^{-1}\pmod m.                            \tag{19}
\]

Given a lower pair score \(S=C_{e'}\) and derivative-potential sum
\(\Psi=B_{e'}\), write
\[
 s=y'+z',\qquad r=y'z'.
\]
From
\[
 \Psi=3a(s^2-2r)+2bs
\]
one gets
\[
 r={3as^2+2bs-\Psi\over6a}.                                 \tag{20}
\]
Substitution into \(P(y')+P(z')=S\) gives the genuine cubic
\[
 3a^2s^3+6abs^2
 +(4b^2-6ac-3a\Psi)s
 +(6aS-2b\Psi-12ad_0)=0.                                  \tag{21}
\]
At every good prime this has at most three \(s\)-roots, and each \(s\)
fixes \(r\), hence at most two ordered lower pairs.  Thus a regular
\((\tau,z)\) code has boundedly many target residue tuples at each prime.

This confirms that the four-state code has enough algebraic information.
Its unresolved problem is entirely **how many codes the same five-root
prefix must pay**, not how to decode one code.

The singular branch \((\alpha,m)>1\) is genuinely different and should be
kept separate; (19) cannot be inverted there.  Proposition 1 deliberately
avoids this issue because it only needs \(\tau\).

## 7. Polynomially small amplitude

When
\[
             \lambda=n^{-\rho}
\]
with fixed \(\rho>0\), (13) becomes
\[
             m\asymp M\,n^{-4\rho-o(1)}.
\]
Proposition 1 then leaves an integer-lift factor
\[
             1+M/m\asymp n^{4\rho+o(1)}.                   \tag{22}
\]
So the padded composite is no longer a complete fifth-scale supplier by
itself.  One needs either

* another independent raw/same-slot factor of size \(n^{4\rho+o(1)}\);
* a correspondingly stronger \(\tau\)-menu saving; or
* an independent argument showing that such polynomially small-amplitude
  bands are already subcritical.

This cleanly separates the fixed/subpower-amplitude frontier from the
all-amplitude problem.

## 8. Updated P0 for the padded-composite route

At fixed/subpower amplitude, the highest-value missing statement is now:

> **Composite score-shift compression.**  On a power-dense portion of the
> padded same-level \(pq\)-marked octuples, after fixing one source quartet
> and one target root, the cross-pair score shift
> \[
>      \tau=C_{e'}-C_e\pmod{pq}
> \]
> lies in an \(M^{o(1)}\) prefix-measurable menu.

Any proof of this statement immediately closes that portion by Proposition
1.  The special case \(\tau=0\) is enough.

A valid substitute is a positive weighted theorem that directly sums the
anchored \(\tau\)-fibres at fifth scale without first converting them to a
pointwise short menu.  The existing fixed-carry \(\ell^2\) theorem is not
yet such a result because the positive code-support loss remains unpaid.

This route is now competitive with the double-prime-square lift-index
route: both already possess critical genuine modulus depth, and both have
been reduced to one explicit projection/correlation statement rather than
another search for primes.
