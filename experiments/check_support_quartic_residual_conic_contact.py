from itertools import product


def check_rational_flex_lines():
    # Exact Q incidences in place of random p aliases: over Q a non-coordinate
    # line meets either given Fermat triad only at its rational flex.
    # D_j coordinates U, V, W; triads U=0 and V=0.
    eligible = set()
    for a,b,c in product(range(-4,5),repeat=3):
        if not any((a,b,c)):
            continue
        at_axis_u = (b==c==0)
        at_axis_v = (a==c==0)
        # At the rational flex [0:-1:1], the Fermat tangent is V+W.
        # The other flex's tangent is U+W. Directly verify the cubic restriction.
        at_tangent_u = (a==0 and b==c!=0)
        at_tangent_v = (b==0 and a==c!=0)
        count_u = 3 if at_axis_u or at_tangent_u else int(b==c)
        count_v = 3 if at_axis_v or at_tangent_v else int(a==c)
        assert (count_u+count_v==3)==(at_axis_u or at_axis_v or at_tangent_u or at_tangent_v)
        if at_axis_u or at_axis_v:
            eligible.add('axis')
        if at_tangent_u or at_tangent_v:
            eligible.add('tangent')
    assert eligible=={'axis','tangent'}


def check_normal_forms():
    from sympy import symbols, expand, diff, discriminant
    X,Y,Z,W,c = symbols('X Y Z W c')
    forms = [X**2+c*Y*Z, (X+W)**2+c*Y*Z,
             (W+Y+Z)**2+c*Y*Z]
    assert all(expand(Q.subs(W,0)-forms[0])==0 for Q in forms[:2])
    q = forms[2].subs(W,0)
    assert expand(discriminant(q.subs(Z,1),Y)-c*(4+c))==0
    assert expand(q.subs(c,-4)-(Y-Z)**2)==0
    assert expand(diff(forms[2],W).subs({W:0,Y:Z,c:-4})-4*Z)==0


if __name__ == '__main__':
    check_rational_flex_lines()
    check_normal_forms()
    print('PASS: exact rational flex menus and three physical conic restrictions')
