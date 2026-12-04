# Stationary q^2 cell plus the known scalar exactifies the ordinary defect

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** upgrades the stationary \(pq^2\) supplier from a subcritical CRT modulus to a fifth-scale terminal on its derivative-regular four-distinct A-column. No additional prime is needed. The mechanism is a genuine physical q-adic Taylor digit supplied by the already-known exact scalar, not a phase/Hensel digit and not the disproved single-native-prime raw-menu inference. Repeated cross-level endpoint branches remain on their existing lower-dimensional ledger. The unrestricted scalar eighth remains OPEN globally.

This strengthens both

- \`notes/five-root-stationary-pq2-raw-supplier.md\`; and
- the main-integrator upgrade which observes that the derived A-block is
  completely collapsed in one physical \(q^2\)-cell.

The earlier price
\[
M^{o(1)}\left(1+\frac{M}{pq^2}\right)
\]
uses only the residue class of the unread positive root.  It misses one
more piece of information which is already present: the target scalar is
known exactly from the source quartet.

## 1. Physical input

Use two different stationary levels with the same actual stationary roots,
as in the stationary cross-level construction.  The derived target A-block
is
\[
R_A=(x,w;\,y,z)
=
(u_{A_1},v_{A_2};\,v_{A_1},u_{A_2})
\tag{1}
\]
and the derived B-block is a source quartet at the same exact nonzero scalar
\[
\Delta
=
P(x)+P(w)-P(y)-P(z)\ne0.
\tag{2}
\]

The stationary colour fixes one full \(q^2\)-cell
\[
r\pmod{q^2}
\]
for **all four roots** in (1):
\[
\boxed{
x,w,y,z\equiv r\pmod{q^2}.
}
\tag{3}
\]

The regular stationary branch was extracted after deleting
\[
q\mid P'(r).
\]
More precisely the original stationary theorem retains
\[
q\nmid P'(u_A)
\]
on the full A-column, and \(u_A\equiv r\pmod q\), so
\[
\boxed{
P'(r)\in(\mathbf Z/q^2\mathbf Z)^\times.
}
\tag{4}
\]

The own prime \(p\) and its rows remain genuine parts of the positive
extraction, but they are not needed for the terminal below.

## 2. Exact q-adic Taylor identity

Write the integral cubic as
\[
P(X)=aX^3+bX^2+cX+d.
\]

Choose any integer representative \(r\) of the fixed cell in (3), and write
\[
x_i=r+q^2k_i
\]
for the four signed roots.

For one integer \(k\),
\[
\boxed{
P(r+q^2k)
=
P(r)
+q^2kP'(r)
+q^4k^2(3ar+b)
+q^6ak^3.
}
\tag{5}
\]

Let
\[
H=x+w-y-z
\tag{6}
\]
be the ordinary raw defect.  Because the signed multiplicities are \(2-2\),
the constant terms in (5) cancel and (3) gives
\[
H=q^2h_0,
\qquad
h_0=k_x+k_w-k_y-k_z\in\mathbf Z.
\tag{7}
\]

Apply (5) to (2), divide by \(q^2\), and reduce modulo \(q^2\):
\[
\boxed{
\frac{\Delta}{q^2}
\equiv
P'(r)\,h_0
\pmod{q^2}.
}
\tag{8}
\]

Thus the complete source quartet, which knows \(\Delta\), and the already
fixed stationary colour determine
\[
\boxed{
h_0
\equiv
\frac{\Delta}{q^2}\,P'(r)^{-1}
\pmod{q^2}.
}
\tag{9}
\]

No target companion root has been read.

## 3. Archimedean width makes the q^2 digit exact

At critical height
\[
M\asymp n^2,
\qquad
q\asymp n^{1/2+\beta},
\qquad
\beta>0.
\]
Hence
\[
\boxed{
q^4=M\,n^{4\beta+o(1)}\gg M.
}
\tag{10}
\]

All physical roots lie in an interval of length \(O(M)\), so
\[
|H|\le C M
\]
for an absolute fixed \(C\) (one may take \(C=4\)).  Therefore
\[
|h_0|
\le
\frac{CM}{q^2}.
\tag{11}
\]

For sufficiently large \(n\), (10) gives
\[
\frac{2CM}{q^2}<q^2.
\tag{12}
\]

So at most one integer in the allowed physical interval can occupy the
residue class (9).  Consequently
\[
\boxed{
\text{source quartet + stationary colour}
\Longrightarrow
H\text{ exactly}.
}
\tag{13}
\]

This is stronger than \(q^2\mid H\).  It has effectively used the next
\(q^2\)-digit of the **known scalar** to recover the quotient \(H/q^2\).

## 4. Exact H plus one target anchor is already divisor-thin

Now expose the fifth root
\[
x=a_0
\]
of the target quartet.

For clarity first work with the integral depressed cubic
\[
f(X)=X^3+\kappa X.
\]
Write the target as
\[
(a_0,d;\,b,c),
\qquad
T=f(a_0)+f(d)-f(b)-f(c),
\]
and let
\[
W=a_0+d-b-c
\]
be the now-known exact ordinary defect.

The exact identity used elsewhere in the repository is
\[
\boxed{
T-f(a_0)+f(a_0-W)
=
3(b+c)(d-b)(d-c).
}
\tag{14}
\]

The left side is completely known from

1. the source quartet through \(T\);
2. the fifth root \(a_0\); and
3. the recovered exact \(W\).

On the four-distinct one-sign live branch the right side in (14) is nonzero:
\(d=b\) or \(d=c\) is a repeated target root, while \(b+c=0\) lies outside
the retained one-sign tail.

Therefore the three integer factors on the right are chosen from the
divisors of one fixed nonzero polynomial-height integer.  There are only
\[
M^{o(1)}
\]
ordered factor triples.

Given
\[
B=b+c,\qquad
X=d-b,\qquad
Y=d-c,
\]
one recovers \(b,c,d\) uniquely up to fixed ordering, with the compatibility
condition
\[
B=2d-X-Y
\]
only deleting candidates.  Hence
\[
\boxed{
\#\{\text{target completions for the literal five-root prefix}\}
\le M^{o(1)}.
}
\tag{15}
\]

For a general fixed cubic, use the standard integral depression
\[
X=3a x+b.
\]
The transformed cubic
\[
F(X)=X^3+\kappa X
\]
has signed scalar
\[
27a^2\Delta
\]
and transformed ordinary defect
\[
3aH.
\]
All coefficient changes are fixed, so (14)--(15) apply with the same
subpower divisor cost.

## 5. The zero-factor branch is already lower-dimensional

If the known left side in (14) vanishes, then
\[
(b+c)(d-b)(d-c)=0.
\]

On the live root-private one-sign branch this is impossible.

If the global proof has not yet removed these aliases, they are precisely:

- a repeated positive/negative endpoint \(d=b\) or \(d=c\); or
- the fixed reflected zero-sum pair \(b+c=0\).

Both are existing lower-dimensional / exact pair-score exceptional ledgers.
No generic \(M/q^2\) lift family survives here.

Thus the exact-H terminal does not require a new zero branch.

## 6. Projection order is legal

The information is supplied in the correct order.

Before the target completion is read, the stationary positive extraction has
already fixed

- \(q\);
- the full A-column cell \(r\bmod q^2\);
- the regularity \(q\nmid P'(r)\);
- the two stationary levels after their same-\((z_A,z_B)\) pairing.

Expose the B-block as the complete source quartet.  This fixes the exact
nonzero scalar \(\Delta\).

Equation (9) then determines \(H\) **before** the last three target roots are
read.  Only after that do we expose one target root and use (14).

There is no answer-selected prime and no raw-moment menu inferred from a
single native divisor.

## 7. This is not a forbidden “phase depth = raw depth” promotion

The earlier prime-power audit correctly warns that a \(q^4\) Fourier phase
or normalized cubic-score digit is not a physical \(q^4\)-matching.

Nothing of that kind is claimed here.

The physical input is only the genuine statement
\[
x,w,y,z\equiv r\pmod{q^2}.
\]

The extra information comes from the exact integer scalar:
\[
\Delta/q^2.
\]

Equation (8) is an ordinary Taylor congruence for the **literal raw ordinary
defect quotient**
\[
H/q^2.
\]

We do not claim any root gap is divisible by \(q^3\) or \(q^4\).
The archimedean inequality \(q^4\gg M\) merely turns one residue class for
\(H/q^2\) into one exact integer.

This is compatible with the explicit depth-two fixtures where physical root
gaps have exact \(q\)-valuation two.

## 8. Regression

The exact finite regression
\[
\texttt{experiments/five_root_stationary_q2_scalar_exactification.py}
\]
uses
\[
P(x)=2x^3+3x^2+5x+7,
\qquad q=11,
\qquad r=5,
\]
and four roots in the same \(121\)-cell.

It checks exactly that

- \(q^2\mid H,\Delta\);
- \(P'(r)\) is a q-unit;
- (9) recovers the signed integer \(H/q^2\);
- the integral depression has scalar \(27a^2\Delta\) and ordinary defect
  \(3aH\);
- the rooted factorization (14) holds identically on the example.

It is a typing/algebra regression, not an asymptotic positive-mass claim.

## 9. Consequence for the stationary supplier frontier

The earlier stationary ledger treated
\[
pq^2=n^{1+a+2\beta}
\]
as a subcritical same-slot modulus and left a width
\[
n^{1-a-2\beta}.
\]

On the derivative-regular full A-column this width is artificial.  The
known scalar exactifies the ordinary defect before ordinary CRT lifting is
performed.

Therefore:
\[
\boxed{
\text{four-distinct regular stationary A-block}
\Longrightarrow
\text{literal five-root fifth-scale terminal}.
}
\tag{16}
\]

The own \(p\)-factor is useful provenance from the positive construction but
is not needed by the terminal.

The live stationary issues are now only:

1. cross-level endpoint repetitions in the amplified same-stationary-root
   pair count, to the extent they are not already covered by the global
   repeated-root ledger;
2. transferring the positive stationary pair lower to the four-distinct
   regular A-block without losing the power amplification.

No additional root-scale score prime or second square modulus is needed on
the clean branch.
