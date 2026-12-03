# Support — fixed-score relative rank for the literal B09 quotient

This concerns \(Q(q,d)/Q(q_0,d)\) for the **literal**
ordered record-block phase \(Q\), not the A03 native product
\(W=(A_d-A_q)(B_d-B_q)\).
It is a generic relative fibre result, not uniform fixed-level
closure or a way to import a signed lower. The target's
actual native score plane is held and smooth.

Use the notation, ordering, live flags and exact fixed
nonzero carry of the
[actual CP50 two-port labels](support-native-fixed-carry-literal-two-port-fibres.md).
Write the source forward chords \((x,y),(u,v)\) with
gaps \(j,k\), active scores \(G,-G\), and sums
\(M=x+y,\ N=u+v\). At \(q_0\) use primes.
The target \((A,V),(W,B)\) lies in the actual plane
\(f(A)+f(W)=f(V)+f(B)=C\).
Work at a sufficiently large inert prime,
signed raw-injective on the actual roots, so
\(M,N,M',N'\) and the two source gaps and active
scores are nonzero. The smoothness condition on \(C\)
is the one in the
[actual fixed-score geometry](support-c01-relative-rank-fixed-native-score-shift.md).
A source pair sharing either ordered true forward chord
has the usual divisor-thin companion at the fixed actual
carry; remove this accounted case.
We show, except for \(O(1)\) further physical \(q_0\)'s
per actual \(q\), that
\[
            \big(H(q,d)-H(q_0,d),\ Q(q,d)/Q(q_0,d)\big)
 \tag{1}
\]
is algebraically independent on the native target surface.

## 1. A real relative pole divisor

Use the actual pole \(A-V=j\) of the source \(q\)'s
first forward bracket. The two other roots are the
companion cubics
\(f(W)=C-f(A),\ f(B)=C-f(A-j)\).
This divisor is geometrically irreducible and has
all nine simultaneous infinity slopes
\(W/A\to\rho,\ B/(A-j)\to\sigma\) with
\(\rho^3=\sigma^3=-1\). Indeed the two cubic extensions
are irreducible (smooth pair plane). Their finite
branch supports in \(A\) are translates by the
nonzero \(j\), and cannot coincide in a prime
characteristic exceeding their fixed size. If either
cubic factored over the other degree-three field, it
would have a root there and the two degree-three
extensions would be equal, contradicting their branch
supports. The composed degree is nine; at infinity
the two cubic projections split into three distinct
unramified local slopes each. This is the same exact
pole divisor as in Section 1 of the fixed-score native
\(W\) rank proof, not use of an absolute \(H\)-tag.

The actual graph relative voltage \(J=H(q,d)-H(q_0,d)\)
has a pole on the divisor. If \(j\ne j'\), only \(q\)'s
first port has the pole; the other target gap is not
constant on the divisor, as seen using \(\rho\ne\sigma\).
If \(j=j'\) but the actual first chords differ, their
difference residue is
\((G-D)(A-x)-(G'-D)(A-x')\), where \(D=f(A)-f(A-j)\)
has nonzero quadratic leading term. Its quadratic
coefficient distinguishes \(x,x'\); hence it is again
a true relative pole.

## 2. Actual parallel expansion of the quotient

For a source chord \((x,y)\), a large parallel target
\((Z,Z-b)\), its original quotient is
\[
 \theta=
 \frac{(f(Z)-f(x))(j^2R(Z,Z-b)-G b)}
      {jG\{(Z-x)R(Z-b,y)-(Z-b-y)R(Z,x)\}},\qquad
 R(x,y)=x^2+xy+y^2+\kappa .
\]
The inner denominator has degree at most two in \(Z\);
its first coefficients are
\[
             -(2j+b),\qquad b^2+b(3x-y)+y^2-x^2 .
\]
For \(2j+b\ne0\) this yields
\[
 \theta=-\frac{3j}{G(2j+b)}Z^3
         \left(1+\frac{(b-j)(x+y)}{(2j+b)Z}
                        +O(Z^{-2})\right).               \tag{2}
\]
In particular at \(b=j\) the true \(\theta\) is
\(-(f(Z)-f(x))/G\) exactly as a rational restriction.
If \(b=-2j\) the denominator's degree-one coefficient
is \(-3jM\), nonzero; the quotient has order four
with first relative \(Z^{-1}\) coefficient
\[
              j-M/4-(3j^2+4\kappa)/(4M).                \tag{3}
\]
The constant inner denominator there is
\(-3j(M^2+4jM+3j^2+4\kappa)/4\), which verifies the sign
in (3). These are the literal forward quotient
expansions, not the Mellin potential product.

On the tested divisor use the three same-slope branches
\(\rho=\sigma\). Then \(W=\rho A+O(A^{-1})\),
\(B=\rho(A-j)+O(A^{-1})\), and the second target
gap is \(\rho j+O(A^{-2})\).
The CP50 true whole-record phase is
\(Q=(G/D)(V_f/U_f)\theta_1\theta_2\), not merely the
two forward factors. In the relative quotient the common
\(D\) cancels and the ratio of the \(V_f/U_f\)'s is
\(1+O(A^{-3})\) since both target cubic root scores
are long. The source scores \(G,G'\) change only the
nonzero leading constant. Thus, when all leading
denominators in (2) are nonzero, the relative first
coefficient of \(Q(q,d)/Q(q_0,d)\) is exactly
\[
 -C_1+\frac1\rho\left(
     \frac{(\rho j-k)N}{\rho j+2k}
      -\frac{(\rho j-k')N'}{\rho j+2k'}\right),\qquad
 C_1=\frac{(j-j')M'}{2j'+j}.
 \tag{4}
\]

## 3. Finite-degree source-pair exceptions, including the reduced parallel order

If \(2j'+j=0\), the ratio has a zero at a primitive
non-field common-slope branch (the first primed port
has higher order and both second ports have order
three). If just one second-port pivot vanishes at
\(\rho=-1\), the ratio instead has a zero or pole
there, provided \(2j'+j\ne0\) already holds.
In both cases it is nonconstant as a restriction to
the irreducible pole divisor.

Assume first all the leading pivots usable. Clear the
denominators of (4); vanishing at the three \(\rho\)'s
requires the coefficients of \(\rho,\rho^2\) and the
reduced constant modulo \(\rho^3+1\) to vanish. Writing
\(b=k'\), these are
\[
\begin{split}
 &j^2(N-N')-2j(k+b)C_1=0,\\
 &j[(2b-k)N-(2k-b)N']-4kbC_1=0,\\
 &-2kb(N-N')+C_1j^2=0 .
\end{split}
\]
If \(j=j'\) then \(C_1=0\), these give \(N=N',k=k'\)
and we removed the shared true second chord. Otherwise
\(C_1\ne0\), since \(M'\) is a unit.
Then \(j^3=4kb(k+b)\), giving at most two choices of
\(b\). If \(b=-2k\), the second condition would
force \(N=0\), excluded.
If \(b\ne k,-2k\), eliminating \(N-N'\) in the
middle equation gives \(C_1=3jN/[2(2k+b)]\);
now \(N'\) is fixed too. The known \(b,N'\)
fix the true second chord score. The source native
identity then requires
\[
 j'\big(3(M')^2/4+(j')^2/4+\kappa\big)
          =-b\big(3(N')^2/4+b^2/4+\kappa\big),
 \qquad
 M'=C_1(2j'+j)/(j-j').
\]
This is a nonzero bounded-degree rational equation
in \(j'\): at infinity \(M'\) stays finite and the
left has a cubic pole. It gives only \(O(1)\) residues
and physical \(q_0\)'s for fixed \(q\).
The remaining \(b=k\) with \(C_1\ne0\) requires
\(j^3=8k^3\), hence \(j=2k\) at the inert prime.
This is exactly the double second-port pivot handled next.

If both second-port pivots vanish at \(\rho=-1\),
then \(k=k'=j/2\). At either of the two primitive
\(\rho\)'s, (4) forces \(C_1=(N-N')/2\).
When both target slopes are \(-1\), \(W=-A+O(A^{-2})\),
\(B=-(A-j)+O(A^{-2})\) and their gap is
\(-j+O(A^{-3})\); the absence of the \(A^{-1}\) corrections
follows from the odd depressed cubic. Thus (3)
applies with this unchanged first coefficient.
Its contribution in the \(A\) scale to the first
relative term is
\[
       \frac{N-N'}4\left(1-\frac{3k^2+4\kappa}{NN'}\right).
\]
If \(N=N'\), both second true chords coincide. Otherwise
vanishing together with \(C_1=(N-N')/2\) forces
\(NN'=-(3k^2+4\kappa)\). This fixes \(N'\) from the
first actual source (or is impossible on its unit
chart). The source rational score equation just
used gives \(O(1)\) more actual mates.
Thus there is no need to discard every source on
the fixed parallel slope \(j=2k\).

We have proved that the restriction of the literal
\(Q\)-ratio to the genuine irreducible \(J\)-pole
divisor is nonconstant outside the specified thin
source list. The divisor valuation of \(J\) is then
negative and that of the ratio zero with transcendental
residue. A polynomial relation in \(J,R\), \(R=Q_q/Q_{q_0}\),
would have each nonzero coefficient in \(R\) of
valuation zero, and its largest \(J\)-power would
give a unique negative leading valuation. This proves
algebraic independence and a generically finite map
in (1) (and generic differential rank two in sufficiently
large characteristic).

## 4. Direction of the remaining gap

For each such actual source pair and held smooth score
plane there are at most a bounded number of exceptional
literal relative labels with positive-dimensional target
fibres: the map is generically finite on a surface, so
a curve of positive-dimensional fibre labels would
force its entire irreducible domain to map into that
curve. Bounded degree permits elimination/constructibility
to price the number of isolated exceptional labels.
There is **not** yet a target-scale mass upper on
the possible target curves themselves. It also remains
unproved that any original heavy signed input
supplies this actual fixed-plane relative \(Q\) operator.

The [finite regression](../experiments/check_support_literal_relative_theta_rank.js)
checks the original ordered quotient expansions, including
degree drop and the relative coefficient constraints,
not acceptance of the original scalar result.
