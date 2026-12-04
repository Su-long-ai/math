# Common-cell scalar exactification: any regular modulus above sqrt(M) is a five-root terminal

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** general terminal theorem abstracting the stationary \(q^2\) mechanism.  If all four target roots lie in one prefix-known physical residue cell modulo an integer modulus \(m\), the cubic derivative is a unit on that cell, and \(m^2\) exceeds the physical ordinary-defect height, then the known exact scalar recovers the exact ordinary defect.  One target anchor then gives only \(M^{o(1)}\) completions.  No second prime, raw-moment menu, or deeper physical root matching is needed.

This theorem should be used before pricing a common-cell structure by the
naive lift width \(M/m\).

## 1. General integral cubic and one common cell

Let
\[
P(X)=aX^3+bX^2+cX+d\in\mathbf Z[X]
\]
be fixed.

Take a target quartet
\[
(x,w;\,y,z)
\]
with exact nonzero scalar
\[
T=P(x)+P(w)-P(y)-P(z).
\tag{1}
\]

Assume all four physical roots lie in one known residue cell modulo
\[
m\ge1:
\qquad
x,w,y,z\equiv r\pmod m.
\tag{2}
\]

Write
\[
x_i=r+mk_i.
\]

The ordinary defect is
\[
H=x+w-y-z
=m h,
\qquad
h=k_x+k_w-k_y-k_z.
\tag{3}
\]

## 2. First scalar digit recovers the ordinary quotient

For every integer \(k\),
\[
P(r+mk)
=
P(r)
+mkP'(r)
+m^2k^2(3ar+b)
+m^3ak^3.
\tag{4}
\]

The constant terms cancel in the signed \(2-2\) scalar (1), so \(m\mid T\).
After dividing by \(m\) and reducing modulo \(m\),
\[
\boxed{
\frac{T}{m}
\equiv
P'(r)\,h
\pmod m.
}
\tag{5}
\]

Assume
\[
\boxed{\gcd(P'(r),m)=1.}
\tag{6}
\]
Then the source-known exact scalar and the prefix-known cell determine
\[
\boxed{
h
\equiv
\frac{T}{m}P'(r)^{-1}
\pmod m.
}
\tag{7}
\]

This uses only the literal integer scalar; there is no phase/Hensel
reinterpretation.

## 3. Archimedean exactification threshold

Suppose every physical root lies in an interval of length \(O(M)\), so
\[
|H|\le C_PM
\tag{8}
\]
for a fixed constant depending only on the chosen normalization.

Then
\[
|h|\le \frac{C_PM}{m}.
\tag{9}
\]

If
\[
\boxed{
m^2>2C_PM,
}
\tag{10}
\]
the allowed interval for \(h\) has length \(<m\).  Therefore its residue
class (7) contains at most one actual integer.

Hence
\[
\boxed{
\text{known scalar }T
+\text{ common regular }m\text{-cell}
+\ m^2\gg M
\Longrightarrow
H\text{ exactly}.
}
\tag{11}
\]

The constant \(2C_P\) is irrelevant at fixed-power separation.  At critical
height, any genuine common-cell modulus
\[
m=M^{1/2+\eta}
\]
with fixed \(\eta>0\) has power room.

## 4. Exact H is a literal five-root terminal

Pass to the standard integral depressed coordinate
\[
X=3a x+b.
\]
The transformed cubic is
\[
F(X)=X^3+\kappa X+\text{constant},
\]
the signed scalar is a fixed nonzero multiple of \(T\), and the ordinary
defect is a fixed nonzero multiple of \(H\).

Thus it suffices to work with
\[
f(X)=X^3+\kappa X.
\]

Expose one target root \(A\) and write the remaining roots as
\[
(A,D;\,B,C),
\qquad
W=A+D-B-C
\]
with exact \(W\) already known from (11).

The identity
\[
\boxed{
T_f-f(A)+f(A-W)
=
3(B+C)(D-B)(D-C)
}
\tag{12}
\]
is exact.

On the live four-distinct one-sign branch the right side is nonzero.
Therefore its three integer factors are chosen from the divisors of one
fixed nonzero polynomial-height integer.  This gives
\[
M^{o(1)}
\]
ordered factor triples and hence
\[
\boxed{
M^{o(1)}
}
\tag{13}
\]
actual target completions for the literal five-root prefix.

Repeated-root and reflected zero-sum branches are the usual lower-dimensional
binary-score ledgers and may be paid separately; the stationary application
has an explicit repeated-endpoint theorem already.

## 5. Composite moduli are allowed

Nothing in §§1--4 requires \(m\) to be prime or a prime power.

If
\[
m=\prod_i m_i
\]
is a genuine physical common-cell modulus and
\[
\gcd(P'(r),m)=1,
\]
equations (4)--(7) hold directly modulo the whole integer \(m\).

Thus several already-supplied physical cell moduli may be combined **only
when the same four target roots are known to occupy one common CRT cell**.
This is stronger than having separate internal positive-to-negative
matchings and avoids the singular raw-moment ambiguity.

## 6. Relation to existing supplier interfaces

This theorem strictly separates three notions which were previously easy
to conflate.

### Common-cell measurement

All four target roots satisfy
\[
x_i\equiv r\pmod m.
\]
If \(m^2\gg M\) and the derivative is a unit, the known scalar exactifies
\(H\).  This note closes it.

### Positive-to-negative matching

The two positive roots merely match the two negative roots modulo \(m\).
This gives
\[
H\equiv Q\equiv0\pmod m
\]
but not one common cell.  The exactification argument above does not apply
without additional structure.

### Score/phase depth

A score is controlled modulo \(m^2\) or a Fourier phase has denominator
\(m^2\), but physical roots need not share a residue cell.  This also does
not imply (11).

So the theorem does not contradict the earlier prime-power-depth audit.

## 7. Stationary application

In the stationary cross-level A-block,
\[
m=q^2,
\qquad
q\asymp n^{1/2+\beta},
\qquad
M\asymp n^2.
\]
All four roots lie in one fixed \(q^2\)-cell and the retained derivative is
a q-unit.  Hence
\[
m^2=q^4=M n^{4\beta+o(1)}\gg M,
\]
and (11)--(13) recover exactly
\`five-root-stationary-q2-scalar-exactification.md\`.

The own p-row is not needed for the decoder.

## 8. Search rule for future supplier audits

Whenever a positive inverse theorem supplies a four-root target in one
actual residue cell modulo a physical modulus \(m\), check the following
**before** asking for another independent prime:

1. is the exact scalar already known from a source quartet?
2. is \(P'(r)\) a unit modulo \(m\)?
3. is \(m^2>M^{1+o(1)}\)?

If yes, the local five-root supplier problem is already solved by scalar
exactification.

The remaining work is only source coverage / weight normalization.
